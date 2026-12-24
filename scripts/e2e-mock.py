"""E2E test: Full Mock bundle Official — jawab pake answer key bener, speaking multi-turn, assert band.

Run: python scripts/e2e-mock.py  (server: npm run start di port 3000)
Dump key dulu: node_modules\\.bin\\jiti scripts\\dump-official-questions.ts
"""
import json
import re
import sys
from playwright.sync_api import sync_playwright, TimeoutError as PWTimeout

BASE = "http://localhost:3000"
KEYS = json.load(open("scripts/official-bundle.json", encoding="utf-8"))
WORD160 = " ".join(["lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor"]) * 14
WORD260 = " ".join(["lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore"]) * 13

fails = []
clicked = []


def check(name, cond, extra=""):
    print(("PASS  " if cond else "FAIL  ") + name + ("" if cond else f"  {extra}"))
    if not cond:
        fails.append(name)


def click_btn(page, text, timeout=8000):
    loc = page.locator(f"button:has-text('{text}')").first
    loc.wait_for(state="visible", timeout=timeout)
    loc.click()
    clicked.append(text)


def maybe_click(page, text, timeout=2500):
    try:
        loc = page.locator(f"button:has-text('{text}')").first
        loc.wait_for(state="visible", timeout=timeout)
        loc.click()
        clicked.append(text)
        return True
    except PWTimeout:
        return False


def option_code(text):
    return re.split(r"[.\s]", text.strip())[0]


def answer_questions(page, questions):
    """Isi kartu soal sesuai answer key, urut DOM."""
    cards = page.locator("div.ios-glass-soft:has(span.font-mono)")
    n = cards.count()
    if n != len(questions):
        check(f"card count == {len(questions)}", False, f"got {n}")
        return
    for i, q in enumerate(questions):
        card = cards.nth(i)
        qtype, ans = q["type"], q["answer"]
        if qtype in ("tfng", "ynng"):
            card.locator(f'button:text-is("{ans}")').first.click()
        elif qtype in ("mcq", "matching_headings"):
            btns = card.locator("button")
            hit = None
            for j in range(btns.count()):
                if option_code(btns.nth(j).inner_text()) == option_code(ans):
                    hit = btns.nth(j)
                    break
            if hit:
                hit.click()
            else:
                check(f"option for {qtype} q{i + 1}", False, ans)
        else:  # completion / short_answer
            card.locator('input[type="text"]').first.fill(ans)


def ready_gate(page):
    return maybe_click(page, "Start Timer & Begin", timeout=4000)


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(args=[
            "--use-fake-device-for-media-stream",
            "--use-fake-ui-for-media-stream",
        ])
        ctx = browser.new_context(viewport={"width": 1360, "height": 950}, permissions=["microphone"])
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(BASE, wait_until="networkidle")

        maybe_click(page, "Lewati panduan", timeout=5000)
        click_btn(page, "Start Full Mock (2h 45m)")
        click_btn(page, "Official Mock")
        click_btn(page, "Mulai Full Mock Sekarang")
        ready_gate(page)

        # LISTENING 3 parts pake key bener
        for idx, part_qs in enumerate(KEYS["listening"]):
            answer_questions(page, part_qs)
            if idx < 2:
                click_btn(page, f"Lanjut ke Part {idx + 2}")
            else:
                click_btn(page, "Submit Listening & Next Section")
            ready_gate(page)

        # READING 3 passages pake key bener
        for idx, passage_qs in enumerate(KEYS["reading"]):
            answer_questions(page, passage_qs)
            if idx < 2:
                click_btn(page, f"Lanjut ke Passage {idx + 2}")
            else:
                click_btn(page, "Submit Reading & Next Section")
            ready_gate(page)

        # WRITING
        tas = page.locator("textarea")
        tas.first.wait_for(state="visible", timeout=8000)
        tas.first.fill(WORD160)
        click_btn(page, "Task 2 ·")
        page.locator("textarea").first.fill(WORD260)
        if not maybe_click(page, "Skip AI Grade & Continue", timeout=4000):
            click_btn(page, "Submit Writing & Continue")
        ready_gate(page)

        # SPEAKING multi-turn: 12 jawaban (part1 8 + part2 1 + part3 3)
        maybe_click(page, "Start Speaking Interview", timeout=6000)
        turns_total = KEYS["speaking"]["part1"] + KEYS["speaking"]["part2"] + KEYS["speaking"]["part3"]
        for _ in range(turns_total + 4):
            tr = page.locator("textarea")
            if tr.count():
                tr.last.fill(
                    "I live in a small coastal town and I walk along the shore every morning "
                    "because the sea air keeps me calm, and I usually plan my week there. "
                    "For example last month I organised a neighbourhood clean-up which brought people together."
                )
                if maybe_click(page, "Submit Answer", timeout=1500):
                    continue
            page.wait_for_timeout(800)
        maybe_click(page, "Finish Mock without AI Grade", timeout=6000)

        # SUMMARY + assertions
        try:
            page.locator("text=FULL MOCK TEST COMPLETE").first.wait_for(state="visible", timeout=15000)
        except PWTimeout:
            check("summary reached", False)
        page.wait_for_timeout(800)
        page.screenshot(path="e2e-summary.png", full_page=True)
        body = page.inner_text("body")

        m_l = re.search(r"Listening\s*\n\s*(\d+(?:\.\d)?)\s*\n\s*(\d+)/(\d+) correct", body)
        check("listening 23/23 correct", m_l and m_l.group(2) == "23" and m_l.group(3) == "23", m_l and m_l.group(0))
        check("listening band 9.0", m_l and m_l.group(1) == "9.0", m_l and m_l.group(1))
        m_r = re.search(r"Reading\s*\n\s*(\d+(?:\.\d)?)\s*\n\s*(\d+)/(\d+) correct", body)
        check("reading 40/40 correct", m_r and m_r.group(2) == "40" and m_r.group(3) == "40", m_r and m_r.group(0))
        check("reading band 9.0", m_r and m_r.group(1) == "9.0", m_r and m_r.group(1))
        m_o = re.search(r"Overall Band\s*\n?\s*(\d+(?:\.\d)?)", body)
        check("overall band 9.0", m_o and m_o.group(1) == "9.0", m_o and m_o.group(1))
        m_s = re.search(r"\((\d+) turns\)", body)
        check(f"speaking turns >= {turns_total}", m_s and int(m_s.group(1)) >= turns_total, m_s and m_s.group(1))

        check("no page errors", not errors, "; ".join(errors[:5]))

        print("--- CLICKED ---")
        print(" > ".join(clicked[:70]))
        browser.close()
        return 0 if not fails else 1


sys.exit(main())
