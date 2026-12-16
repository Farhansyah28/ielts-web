import { ExamMode, ModuleType } from './types';

export interface StrategySection {
  heading: string;
  points: string[];
}

export function getModuleStrategy(
  module: ModuleType,
  mode: ExamMode
): { title: string; summary: string; sections: StrategySection[] } {
  if (module === 'listening') {
    return {
      title: 'Listening Strategy & Trap Checklist',
      summary: 'Audio hanya diputar 1x pada tes asli. Fokus prediksi kata sebelum audio mulai.',
      sections: [
        {
          heading: '4 Jebakan Klasik IELTS Listening',
          points: [
            'Self-correction: pembicara menyebut tanggal/harga lalu meralat ("£85... oh wait, reduced to £72"). Selalu tunggu akhir kalimat.',
            'Word limit trap: perhatikan batas "NO MORE THAN TWO WORDS AND/OR A NUMBER". Jangan tulis artikel (a/the) jika melebihi batas.',
            'Singular vs Plural: dengarkan akhiran "-s" dengan teliti, terutama di Form/Note Completion.',
            'Synonym shift: kata di soal hampir selalu diparafrase di audio (misal "no lift" → "stairs only").',
          ],
        },
        {
          heading: 'Langkah Cepat Sebelum Play',
          points: [
            'Baca judul Part & 5 soal lebih dulu untuk menebak jenis kata yang kosong (nama, angka, postcode, atau kata benda).',
            'Jangan berhenti lama di satu soal yang terlewat; langsung pindah fokus ke soal berikutnya.',
          ],
        },
      ],
    };
  }

  if (module === 'reading') {
    return {
      title: `${mode === 'academic' ? 'Academic' : 'General'} Reading Strategy`,
      summary: 'Jangan membaca kata per kata dari awal. Gunakan Skimming (ide paragraf) lalu Scanning (lokasi jawaban).',
      sections: [
        {
          heading: 'Membedakan FALSE vs NOT GIVEN',
          points: [
            'TRUE: makna pernyataan cocok dengan teks (biasanya pakai sinonim/parafrase).',
            'FALSE: teks secara eksplisit menyatakan hal yang berlawanan/kontradiktif dengan pernyataan.',
            'NOT GIVEN: tidak ada bukti yang mengonfirmasi atau membantah (hati-hati memakai asumsi pribadi!).',
          ],
        },
        {
          heading: 'Matching Headings & Completion',
          points: [
            'Kerjakan Matching Headings dengan membaca kalimat pertama & terakhir tiap paragraf untuk menangkap ide pokok.',
            'Pada Summary/Sentence Completion, kata jawaban harus diambil persis dari bacaan sesuai ejaan aslinya.',
          ],
        },
      ],
    };
  }

  if (module === 'writing') {
    return {
      title: `${mode === 'academic' ? 'Academic' : 'General'} Writing Blueprint`,
      summary: 'Task 2 berbobot 2x lipat dibanding Task 1. Sisihkan ~20 menit untuk Task 1 dan ~40 menit untuk Task 2.',
      sections: [
        {
          heading:
            mode === 'academic'
              ? 'Struktur 4 Paragraf Task 1 (Min 150 Kata)'
              : 'Struktur Surat Task 1 (Min 150 Kata)',
          points:
            mode === 'academic'
              ? [
                  'P1 Intro: parafrase judul grafik/diagram (apa, di mana, kapan).',
                  'P2 Overview (WAJIB untuk Band 7+): tren utama / nilai tertinggi & terendah tanpa menyebut angka detail.',
                  'P3–P4 Body Details: kelompokkan data secara logis dengan angka pembanding ("whereas", "rose sharply to", "peaked at").',
                ]
              : [
                  'Opening: sesuaikan salam dengan tone ("Dear Sir/Madam" untuk formal, "Dear Sarah" untuk informal).',
                  'Body 1–3: jawab ketiga bullet points dari soal secara jelas dan lengkap.',
                  'Closing: tutup surat dengan sopan ("Yours faithfully" jika tanpa nama, "Yours sincerely" jika menyebut nama).',
                ],
        },
        {
          heading: 'Struktur 4 Paragraf Task 2 (Min 250 Kata)',
          points: [
            'Intro: parafrase isu + nyatakan posisi/tesis dengan jelas.',
            'Body 1 & Body 2: masing-masing 1 ide utama → penjelasan logis → 1 contoh konkret.',
            'Conclusion: rangkum ulang posisi tanpa memunculkan argumen baru.',
          ],
        },
      ],
    };
  }

  return {
    title: 'Speaking Band 7.5+ Framework',
    summary: 'Examiner menilai Fluency, Lexical Resource, Grammar, dan Pronunciation. Jawaban natural lebih baik daripada hafalan kaku.',
    sections: [
      {
        heading: 'Pola Jawab Part 1, 2, dan 3',
        points: [
          'Part 1 (2–4 kalimat): Jawab langsung → beri 1 alasan → tambah 1 contoh singkat.',
          'Part 2 (Cue Card 2 menit): Pakai kerangka PPF (Past: kapan kenal → Present: kondisi sekarang → Future/Feeling: kenapa berkesan).',
          'Part 3 (Diskusi abstrak): Hindari jawaban "I think yes". Pakai perspektif masyarakat, perbandingan generasi, atau kondisi ("If cities restricted cars...").',
        ],
      },
      {
        heading: 'Frasa Pengembang Alami',
        points: [
          'Membeli waktu berpikir: "That’s an interesting question—off the top of my head...", "Looking back on it..."',
          'Membandingkan: "Whereas older generations tend to..., younger people often..."',
        ],
      },
    ],
  };
}
