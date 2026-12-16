import { ReadingTest } from '../types';

export const ACADEMIC_READING_SETS: ReadingTest[] = [
  {
    id: 'starter_reading_academic',
    title: 'Set 1 · Skyscrapers of the Seventeenth Century',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Skyscrapers of the Seventeenth Century',
        subtitle: 'Urban density, engineering, and social stratification in Old Town Edinburgh',
        paragraphs: [
          { label: 'A', text: 'Long before steel-frame skyscrapers transformed Chicago and New York, seventeenth-century Edinburgh was already building upwards. Confined by the Flodden Wall and flanked by the marshy Nor Loch, builders constructed stone tenements reaching twelve storeys high.' },
          { label: 'B', text: 'Unlike modern apartments where penthouses command top prices, ground-floor units were damp and noisy, while the wealthiest merchants preferred the third and fourth floors—high enough to escape street filth yet low enough to avoid exhausting climbs.' },
          { label: 'C', text: 'Timber floors and packed gables meant fires spread quickly. Following a blaze in 1700, the Town Council passed regulations mandating stone party walls and limiting wooden galleries.' },
          { label: 'D', text: 'Vertical living fostered an integrated community where lawyers, printers, and servants shared the same stairwell—helping fuel the Scottish Enlightenment.' },
        ],
        questions: [
          { id: 'ra1_1', number: 1, type: 'tfng', prompt: 'Geographic barriers prevented horizontal expansion in the 1600s.', answer: 'TRUE', explanation: 'Flodden Wall and Nor Loch prevented outward expansion.', evidenceRef: 'Paragraph A' },
          { id: 'ra1_2', number: 2, type: 'tfng', prompt: 'Rich residents generally lived on the topmost floors.', answer: 'FALSE', explanation: 'Wealthiest preferred the third and fourth floors.', evidenceRef: 'Paragraph B' },
          { id: 'ra1_3', number: 3, type: 'tfng', prompt: 'The Council compensated landlords for demolished galleries after 1700.', answer: 'NOT GIVEN', explanation: 'No financial compensation is mentioned.', evidenceRef: 'Paragraph C' },
          { id: 'ra1_4', number: 4, type: 'completion', prompt: 'Officials mandated ____ party walls to halt fires.', answer: 'stone', acceptedAnswers: ['stone'], explanation: 'Mandating stone party walls.', evidenceRef: 'Paragraph C' },
          { id: 'ra1_5', number: 5, type: 'mcq', prompt: 'Why was shared stairwell living historically significant?', options: ['A. Lowered stone prices', 'B. Encouraged cross-profession interaction', 'C. Removed defensive walls'], answer: 'B', explanation: 'Different professions sharing one stairwell spurred intellectual exchange.', evidenceRef: 'Paragraph D' },
        ],
      },
    ],
  },
  {
    id: 'starter_reading_ac_acoustics',
    title: 'Set 2 · Acoustic Physics of Concert Halls',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Designing Sound: Inside Historic Concert Halls',
        subtitle: 'Why geometry, timber, and upholstery shape musical warmth',
        paragraphs: [
          { label: 'A', text: 'Acousticians call a hall warm when it sustains low notes relative to higher pitches. Reverberation time—seconds taken for sound to decay by 60 decibels—suits symphonies at 2.0 seconds, whereas speech theatres require under one second.' },
          { label: 'B', text: 'Nineteenth-century shoebox halls such as Vienna’s Musikverein still outperform many computer-modeled auditoriums because narrow side walls bounce reflections swiftly within 30 milliseconds.' },
          { label: 'C', text: 'Wide fan-shaped halls starve central rows of early lateral reflections, forcing engineers to suspend convex wooden canopies and place mineral wool behind perforated timber panels.' },
          { label: 'D', text: 'Upholstered wool seats absorb roughly as much sound energy as a seated adult so empty rehearsals sound nearly identical to full evening concerts.' },
        ],
        questions: [
          { id: 'ra2_1', number: 1, type: 'tfng', prompt: 'Spoken drama theatres need longer reverberation than symphony halls.', answer: 'FALSE', explanation: 'Speech theatres require under one second vs 2.0 seconds.', evidenceRef: 'Paragraph A' },
          { id: 'ra2_2', number: 2, type: 'tfng', prompt: 'Computer modeling guarantees every modern hall beats older venues.', answer: 'FALSE', explanation: 'Shoebox halls still outperform many computer-modeled halls.', evidenceRef: 'Paragraph B' },
          { id: 'ra2_3', number: 3, type: 'completion', prompt: 'Wide fan-shaped halls lack early ____ reflections in central seats.', answer: 'lateral', acceptedAnswers: ['lateral', 'side'], explanation: 'Starve central rows of early lateral reflections.', evidenceRef: 'Paragraph C' },
          { id: 'ra2_4', number: 4, type: 'completion', prompt: 'Engineers hide ____ wool behind perforated timber panels.', answer: 'mineral', acceptedAnswers: ['mineral'], explanation: 'Mineral wool absorbs harsh echoes.', evidenceRef: 'Paragraph C' },
          { id: 'ra2_5', number: 5, type: 'mcq', prompt: 'Why are concert seats upholstered in wool?', options: ['A. Lower winter heating bills', 'B. Keep acoustics steady between empty and full halls', 'C. Boost stage bass'], answer: 'B', explanation: 'Empty rehearsals match sold-out concerts.', evidenceRef: 'Paragraph D' },
        ],
      },
    ],
  },
  {
    id: 'starter_reading_ac_rewilding',
    title: 'Set 3 · Rewilding Northern Pinewoods',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Returning Ancient Pinewoods',
        subtitle: 'Ecological restoration, deer grazing, and rural livelihoods',
        paragraphs: [
          { label: 'A', text: 'Northern pinewoods now survive in less than two percent of their historic range after centuries of timber felling, sheep grazing, and elevated red deer numbers.' },
          { label: 'B', text: 'Without wolves, red deer browse young saplings before they clear knee height. High wire deer fences protect shoots, yet rare woodland birds such as the capercaillie occasionally collide with wire mesh.' },
          { label: 'C', text: 'Coordinated deer management lowered density to two animals per square kilometre in pilot glens, spurring natural pine regrowth within fifteen years without nursery planting.' },
          { label: 'D', text: 'Rural communities worry forest reserves could replace seasonal estate jobs unless conservationists train locals in ecological monitoring and sustainable crafts.' },
        ],
        questions: [
          { id: 'ra3_1', number: 1, type: 'ynng', prompt: 'Over 95% of the original pinewood range has vanished.', answer: 'YES', explanation: 'Less than two percent survives.', evidenceRef: 'Paragraph A' },
          { id: 'ra3_2', number: 2, type: 'ynng', prompt: 'Wire deer fences pose zero risk to woodland birds.', answer: 'NO', explanation: 'Capercaillie collide with wire mesh.', evidenceRef: 'Paragraph B' },
          { id: 'ra3_3', number: 3, type: 'ynng', prompt: 'Most rural voters favour reintroducing wolves within ten years.', answer: 'NOT GIVEN', explanation: 'Public voting on wolves is not discussed.', evidenceRef: 'Paragraph B' },
          { id: 'ra3_4', number: 4, type: 'completion', prompt: 'Natural regrowth surged when deer fell to ____ per square km.', answer: '2', acceptedAnswers: ['2', 'two'], explanation: 'Two animals per square kilometre.', evidenceRef: 'Paragraph C' },
          { id: 'ra3_5', number: 5, type: 'short_answer', prompt: 'Which bird collides with wire fences? (ONE WORD)', answer: 'capercaillie', acceptedAnswers: ['capercaillie'], explanation: 'Named in Paragraph B.', evidenceRef: 'Paragraph B' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_04_chronometers',
    title: 'Set 4 · Solving Longitude at Sea',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'John Harrison and the Marine Chronometer',
        subtitle: 'Clockmaking, thermal expansion, and eighteenth-century navigation',
        paragraphs: [
          { label: 'A', text: 'Before 1760, ocean navigators could calculate latitude reliably by measuring the noon sun, yet determining east-west longitude remained deadly guesswork because pendulum clocks failed aboard pitching wooden ships.' },
          { label: 'B', text: 'Yorkshire carpenter John Harrison solved the challenge without royal astronomy training. His sea watch H4 replaced heavy swinging pendulums with a compact balance wheel and diamond-tipped escapement.' },
          { label: 'C', text: 'To prevent tropical heat from stretching brass springs and slowing timekeeping, Harrison invented bimetallic strips uniting brass and steel rivets that automatically bent to cancel thermal expansion.' },
          { label: 'D', text: 'On its 1761 Atlantic voyage to Jamaica, H4 lost only five seconds over eighty-one days—beating the British Longitude Act threshold by a wide margin.' },
        ],
        questions: [
          { id: 'ra4_1', number: 1, type: 'tfng', prompt: 'Pendulum clocks kept accurate time aboard rolling ocean vessels.', answer: 'FALSE', explanation: 'Pendulum clocks failed aboard pitching ships.', evidenceRef: 'Paragraph A' },
          { id: 'ra4_2', number: 2, type: 'tfng', prompt: 'Harrison held an advanced degree from the Royal Observatory.', answer: 'FALSE', explanation: 'He was a carpenter without royal astronomy training.', evidenceRef: 'Paragraph B' },
          { id: 'ra4_3', number: 3, type: 'completion', prompt: 'Bimetallic strips joined brass and ____ to counter heat.', answer: 'steel', acceptedAnswers: ['steel'], explanation: 'Uniting brass and steel rivets.', evidenceRef: 'Paragraph C' },
          { id: 'ra4_4', number: 4, type: 'completion', prompt: 'Seconds lost by H4 during its 81-day Jamaica trial: ____', answer: '5', acceptedAnswers: ['5', 'five'], explanation: 'Lost only five seconds.', evidenceRef: 'Paragraph D' },
          { id: 'ra4_5', number: 5, type: 'mcq', prompt: 'What replaced the pendulum inside H4?', options: ['A. Quartz crystal', 'B. Compact balance wheel', 'C. Sand hourglass'], answer: 'B', explanation: 'Replaced pendulums with a compact balance wheel.', evidenceRef: 'Paragraph B' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_05_mycorrhizal',
    title: 'Set 5 · Underground Fungal Networks',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Carbon Exchange Beneath Forest Floors',
        subtitle: 'Mycorrhizal symbiosis and nutrient trade between tree species',
        paragraphs: [
          { label: 'A', text: 'Beneath temperate woodlands, microscopic fungal threads called hyphae wrap around tree roots, forming mycorrhizal networks that enlarge a tree’s mineral-foraging surface up to a hundredfold.' },
          { label: 'B', text: 'In return for phosphorus and nitrogen mined from soil grains, host trees pump up to twenty percent of their photosynthesised sugars downward to feed fungal partners.' },
          { label: 'C', text: 'Isotope-tracing studies show shaded birch seedlings occasionally receive net carbon transferred from sunlit Douglas firs via shared fungi, though ecologists caution that nutrient flow also reflects fungal self-interest rather than pure tree altruism.' },
          { label: 'D', text: 'Clear-cutting entire hillsides severs these subterranean webs, slowing sapling survival unless forestry teams retain scattered veteran seed trees.' },
        ],
        questions: [
          { id: 'ra5_1', number: 1, type: 'ynng', prompt: 'Mycorrhizal hyphae shrink a tree root’s surface area.', answer: 'NO', explanation: 'Enlarge foraging surface up to a hundredfold.', evidenceRef: 'Paragraph A' },
          { id: 'ra5_2', number: 2, type: 'completion', prompt: 'Maximum share of sugars trees allocate to fungi: ____%', answer: '20', acceptedAnswers: ['20', 'twenty'], explanation: 'Up to twenty percent of sugars.', evidenceRef: 'Paragraph B' },
          { id: 'ra5_3', number: 3, type: 'ynng', prompt: 'All ecologists agree carbon sharing proves trees behave purely altruistically.', answer: 'NO', explanation: 'Ecologists caution it reflects fungal self-interest.', evidenceRef: 'Paragraph C' },
          { id: 'ra5_4', number: 4, type: 'completion', prompt: 'Leaving scattered veteran ____ trees protects soil fungal webs.', answer: 'seed', acceptedAnswers: ['seed'], explanation: 'Retain scattered veteran seed trees.', evidenceRef: 'Paragraph D' },
          { id: 'ra5_5', number: 5, type: 'ynng', prompt: 'Fungal networks work identically in arctic tundra moss.', answer: 'NOT GIVEN', explanation: 'Arctic tundra is never mentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_06_desalination',
    title: 'Set 6 · Membrane Physics in Desalination',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Fresh Water from Brine: Reverse Osmosis Advances',
        subtitle: 'Energy recovery, membrane fouling, and ecological brine disposal',
        paragraphs: [
          { label: 'A', text: 'Modern desalination plants push seawater at pressures exceeding 60 bars through spiral-wound polyamide membranes whose pores block dissolved salt ions while letting water molecules pass.' },
          { label: 'B', text: 'Early facilities consumed vast electricity until pressure-exchanger turbines captured energy from high-pressure reject brine, cutting power demand per cubic metre by nearly half.' },
          { label: 'C', text: 'Biofouling—microbial slime colonising membrane surfaces—remains costly, requiring periodic freshwater flushes or UV pretreatment.' },
          { label: 'D', text: 'Discharging dense hypersaline brine through single coastal pipes can suffocate seafloor seagrass meadows; multi-port angled diffusers now dilute salinity rapidly within metres.' },
        ],
        questions: [
          { id: 'ra6_1', number: 1, type: 'completion', prompt: 'Minimum pressure used in seawater reverse osmosis: ____ bars', answer: '60', acceptedAnswers: ['60'], explanation: 'Exceeding 60 bars.', evidenceRef: 'Paragraph A' },
          { id: 'ra6_2', number: 2, type: 'tfng', prompt: 'Pressure-exchanger turbines doubled plant electricity consumption.', answer: 'FALSE', explanation: 'Cut power demand by nearly half.', evidenceRef: 'Paragraph B' },
          { id: 'ra6_3', number: 3, type: 'completion', prompt: 'Microbial slime clogging membranes is called ____.', answer: 'biofouling', acceptedAnswers: ['biofouling'], explanation: 'Biofouling—microbial slime.', evidenceRef: 'Paragraph C' },
          { id: 'ra6_4', number: 4, type: 'completion', prompt: 'Marine plants harmed by undiluted brine pipes: ____ meadows', answer: 'seagrass', acceptedAnswers: ['seagrass'], explanation: 'Suffocate seafloor seagrass meadows.', evidenceRef: 'Paragraph D' },
          { id: 'ra6_5', number: 5, type: 'mcq', prompt: 'How do modern plants disperse reject brine safely?', options: ['A. Freezing it onshore', 'B. Multi-port angled diffusers', 'C. Pumping it into rivers'], answer: 'B', explanation: 'Multi-port angled diffusers dilute salinity.', evidenceRef: 'Paragraph D' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_07_placebo',
    title: 'Set 7 · Neurobiology of Expectation Effects',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'How Context Shapes Pain Relief',
        subtitle: 'Open-label placebos, endorphins, and clinical trial ethics',
        paragraphs: [
          { label: 'A', text: 'Far from mere imagination, inert sugar pills given alongside confident medical rituals trigger measurable releases of endogenous opioids inside pain-modulating brainstem circuits.' },
          { label: 'B', text: 'Functional MRI scans confirm that administering naloxone—a drug blocking opioid receptors—erases placebo analgesia, proving biochemical pathways mediate expectation.' },
          { label: 'C', text: 'Surprisingly, open-label trials where patients are told explicitly that capsules contain zero active medicine still reduce irritable-bowel and back-pain symptoms when paired with supportive clinical care.' },
          { label: 'D', text: 'Researchers stress placebos never shrink tumours or clear bacterial infections; they modulate subjective symptom perception rather than underlying cellular pathology.' },
        ],
        questions: [
          { id: 'ra7_1', number: 1, type: 'tfng', prompt: 'Naloxone strengthens placebo pain relief in brain imaging tests.', answer: 'FALSE', explanation: 'Naloxone erases placebo analgesia.', evidenceRef: 'Paragraph B' },
          { id: 'ra7_2', number: 2, type: 'tfng', prompt: 'Inert capsules only work when patients are deceived about their ingredients.', answer: 'FALSE', explanation: 'Open-label trials still reduce symptoms.', evidenceRef: 'Paragraph C' },
          { id: 'ra7_3', number: 3, type: 'tfng', prompt: 'Expectation effects can cure bacterial pneumonia without antibiotics.', answer: 'FALSE', explanation: 'Placebos never clear bacterial infections.', evidenceRef: 'Paragraph D' },
          { id: 'ra7_4', number: 4, type: 'completion', prompt: 'Natural brain chemicals released during expectation: endogenous ____', answer: 'opioids', acceptedAnswers: ['opioids'], explanation: 'Releases of endogenous opioids.', evidenceRef: 'Paragraph A' },
          { id: 'ra7_5', number: 5, type: 'tfng', prompt: 'Open-label placebos cost hospitals less than standard physical therapy.', answer: 'NOT GIVEN', explanation: 'Hospital costs are not compared.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_08_ancient_polynesians',
    title: 'Set 8 · Non-Instrument Pacific Navigation',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Star Compasses and Ocean Swell Reading',
        subtitle: 'Wayfinding across thousands of kilometres without magnetic compasses',
        paragraphs: [
          { label: 'A', text: 'Long before European caravels crossed open oceans, Polynesian voyagers settled islands spanning the Pacific triangle using double-hulled canoes and mental star compasses.' },
          { label: 'B', text: 'Because stars rise and set at predictable horizon azimuths, master navigators memorised over two hundred rising points; when overcast skies hid stars, pilots felt deep ocean swells refracting around distant invisible atolls.' },
          { label: 'C', text: 'Daytime clues included seabirds such as white terns, which fly out to fish at dawn and return landward at dusk—extending an island’s effective target radius from ten kilometres to eighty.' },
          { label: 'D', text: 'Modern experimental voyages like the 1976 Hokulea crossing from Hawaii to Tahiti vindicated oral traditions by navigating over 4,000 kilometres without charts or GPS.' },
        ],
        questions: [
          { id: 'ra8_1', number: 1, type: 'completion', prompt: 'Approximate number of star horizon points memorised: over ____', answer: '200', acceptedAnswers: ['200', 'two hundred'], explanation: 'Over two hundred rising points.', evidenceRef: 'Paragraph B' },
          { id: 'ra8_2', number: 2, type: 'completion', prompt: 'Seabird species used to locate land at dusk: white ____', answer: 'terns', acceptedAnswers: ['terns'], explanation: 'White terns return landward at dusk.', evidenceRef: 'Paragraph C' },
          { id: 'ra8_3', number: 3, type: 'completion', prompt: 'Distance navigated by Hokulea in 1976 without GPS: over ____ km', answer: '4,000', acceptedAnswers: ['4000', '4,000'], explanation: 'Over 4,000 kilometres.', evidenceRef: 'Paragraph D' },
          { id: 'ra8_4', number: 4, type: 'tfng', prompt: 'Cloudy nights forced Polynesian crews to anchor in mid-ocean.', answer: 'FALSE', explanation: 'Pilots felt ocean swells refracting around atolls.', evidenceRef: 'Paragraph B' },
          { id: 'ra8_5', number: 5, type: 'tfng', prompt: 'Hokulea carried twelve backup magnetic compasses sealed in a box.', answer: 'NOT GIVEN', explanation: 'Sealed compasses are not mentioned.', evidenceRef: 'Paragraph D' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_09_microplastics',
    title: 'Set 9 · Atmospheric Microplastic Transport',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Synthetic Fibres in Mountain Air',
        subtitle: 'Tyre abrasion, atmospheric fallout, and river-to-sky cycling',
        paragraphs: [
          { label: 'A', text: 'Sampling gauges atop remote Pyrenees peaks 1,400 metres high captured hundreds of polyester and polyethylene fragments per square metre daily—proving microplastics travel hundreds of kilometres on high-altitude winds.' },
          { label: 'B', text: 'While disposable food packaging dominates beach cleanups, chemical fingerprinting reveals synthetic tyre-wear rubber and laundry fleece microfibres account for the majority of airborne particulates.' },
          { label: 'C', text: 'Ocean waves also eject marine microplastics back into coastal winds inside bursting sea-spray bubbles, turning seas from pure sinks into secondary emitters.' },
          { label: 'D', text: 'Installing fine mesh washing-machine filters traps up to eighty percent of synthetic lint before wastewater ever reaches municipal treatment plants.' },
        ],
        questions: [
          { id: 'ra9_1', number: 1, type: 'completion', prompt: 'Altitude of Pyrenees sampling station: ____ metres', answer: '1,400', acceptedAnswers: ['1400', '1,400'], explanation: 'Peaks 1,400 metres high.', evidenceRef: 'Paragraph A' },
          { id: 'ra9_2', number: 2, type: 'tfng', prompt: 'Airborne microplastics consist mainly of discarded plastic drink bottles.', answer: 'FALSE', explanation: 'Tyre-wear rubber and laundry microfibres dominate.', evidenceRef: 'Paragraph B' },
          { id: 'ra9_3', number: 3, type: 'completion', prompt: 'Ocean mechanism tossing plastics back into air: sea-____ bubbles', answer: 'spray', acceptedAnswers: ['spray'], explanation: 'Bursting sea-spray bubbles.', evidenceRef: 'Paragraph C' },
          { id: 'ra9_4', number: 4, type: 'completion', prompt: 'Share of synthetic lint trapped by machine filters: up to ____%', answer: '80', acceptedAnswers: ['80', 'eighty'], explanation: 'Traps up to eighty percent.', evidenceRef: 'Paragraph D' },
          { id: 'ra9_5', number: 5, type: 'tfng', prompt: 'Every European country now mandates washing-machine lint filters.', answer: 'NOT GIVEN', explanation: 'Legislation across Europe is not mentioned.', evidenceRef: 'Paragraph D' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_10_bilingual_brain',
    title: 'Set 10 · Cognitive Effects of Bilingualism',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Two Languages Inside One Executive System',
        subtitle: 'Code-switching, cognitive reserve, and methodological debates',
        paragraphs: [
          { label: 'A', text: 'Brain imaging demonstrates that fluent bilinguals never completely switch off their unused language; reading an English word simultaneously activates phonetically similar Spanish or Mandarin competitors.' },
          { label: 'B', text: 'Managing constant competition recruits the dorsolateral prefrontal cortex to inhibit the unwanted vocabulary—a neural workout once hypothesised to sharpen general task-switching speed in children.' },
          { label: 'C', text: 'Large meta-analyses later revealed healthy young adults show minimal reaction-time gaps over monolinguals, whereas clinical studies of older adults still suggest lifelong bilingualism delays dementia symptom onset by three to four years.' },
          { label: 'D', text: 'Psychologists now distinguish dense code-switching communities from compartmentalised speakers, noting social interactional context shapes executive adaptation.' },
        ],
        questions: [
          { id: 'ra10_1', number: 1, type: 'ynng', prompt: 'Bilinguals completely deactivate their second language while reading.', answer: 'NO', explanation: 'Never completely switch off unused language.', evidenceRef: 'Paragraph A' },
          { id: 'ra10_2', number: 2, type: 'ynng', prompt: 'Meta-analyses found huge task-switching speed gains in young bilingual adults.', answer: 'NO', explanation: 'Show minimal reaction-time gaps.', evidenceRef: 'Paragraph C' },
          { id: 'ra10_3', number: 3, type: 'completion', prompt: 'Years lifelong bilingualism may delay dementia symptoms: 3 to ____', answer: '4', acceptedAnswers: ['4', 'four'], explanation: 'By three to four years.', evidenceRef: 'Paragraph C' },
          { id: 'ra10_4', number: 4, type: 'matching_headings', prompt: 'Best heading for Paragraph B:', options: ['i. Brain regions suppressing competing words', 'ii. Dementia statistics in Europe', 'iii. Childhood vocabulary delays'], answer: 'i', explanation: 'Describes prefrontal cortex inhibition.', evidenceRef: 'Paragraph B' },
          { id: 'ra10_5', number: 5, type: 'ynng', prompt: 'Learning three languages doubles dementia delay compared with two.', answer: 'NOT GIVEN', explanation: 'Trilingual comparison is omitted.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_11_roman_concrete',
    title: 'Set 11 · Self-Healing Roman Concrete',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Why Ancient Roman Harbours Endure',
        subtitle: 'Volcanic ash, hot mixing, and calcium-rich mineral sealing',
        paragraphs: [
          { label: 'A', text: 'Modern Portland cement sea walls begin corroding within decades, yet two-thousand-year-old Roman breakwaters remain intact despite relentless Mediterranean surf.' },
          { label: 'B', text: 'Builders mixed volcanic pozzolana ash from Pozzuoli with quicklime and seawater, triggering reactions that grew interlocking crystalline minerals of tobermorite inside the mortar.' },
          { label: 'C', text: 'Recent electron-microscopy studies revealed bright millimetre-scale lime clasts previously dismissed as poor mixing actually formed through exothermic hot mixing at high temperatures.' },
          { label: 'D', text: 'When rainwater enters hairline cracks, these reactive lime clasts dissolve and recrystallise as calcium carbonate, sealing fractures autonomously within weeks.' },
        ],
        questions: [
          { id: 'ra11_1', number: 1, type: 'completion', prompt: 'Volcanic ash ingredient used by Roman engineers: ____ ash', answer: 'pozzolana', acceptedAnswers: ['pozzolana'], explanation: 'Volcanic pozzolana ash.', evidenceRef: 'Paragraph B' },
          { id: 'ra11_2', number: 2, type: 'tfng', prompt: 'Millimetre-scale lime clasts resulted from careless Roman workers.', answer: 'FALSE', explanation: 'Formed intentionally via hot mixing.', evidenceRef: 'Paragraph C' },
          { id: 'ra11_3', number: 3, type: 'completion', prompt: 'Compound recrystallising inside wet cracks: calcium ____', answer: 'carbonate', acceptedAnswers: ['carbonate'], explanation: 'Recrystallise as calcium carbonate.', evidenceRef: 'Paragraph D' },
          { id: 'ra11_4', number: 4, type: 'tfng', prompt: 'Roman harbour walls survive longer than typical modern Portland piers.', answer: 'TRUE', explanation: '2,000 years vs corroding within decades.', evidenceRef: 'Paragraph A' },
          { id: 'ra11_5', number: 5, type: 'tfng', prompt: 'All modern bridges already require volcanic ash mortar.', answer: 'NOT GIVEN', explanation: 'Current building codes are not discussed.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_12_cephalopods',
    title: 'Set 12 · Distributed Intelligence in Octopuses',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Minds with Eight Semi-Autonomous Arms',
        subtitle: 'Peripheral neurons, dynamic camouflage, and RNA editing',
        paragraphs: [
          { label: 'A', text: 'An octopus possesses roughly 500 million neurons—comparable to a dog—yet nearly two-thirds reside along its eight arms rather than inside its central doughnut-shaped brain.' },
          { label: 'B', text: 'Even a severed tentacle temporarily recoils from painful stimuli and passes food toward where the mouth would sit, showing arm ganglia compute local motor reflexes independently.' },
          { label: 'C', text: 'In under a third of a second, skin chromatophores expand or contract to mimic algae, coral, or gravel, despite behavioural evidence indicating most octopuses are colour-blind.' },
          { label: 'D', text: 'Genomic sequencing also uncovers extensive RNA recoding in squid and octopus nerves—allowing rapid protein tuning in changing water temperatures.' },
        ],
        questions: [
          { id: 'ra12_1', number: 1, type: 'completion', prompt: 'Fraction of octopus neurons located in its arms: nearly ____', answer: 'two-thirds', acceptedAnswers: ['two-thirds', '2/3'], explanation: 'Nearly two-thirds reside along arms.', evidenceRef: 'Paragraph A' },
          { id: 'ra12_2', number: 2, type: 'tfng', prompt: 'Most octopuses possess vivid full-colour vision to match coral.', answer: 'FALSE', explanation: 'Evidence indicates most octopuses are colour-blind.', evidenceRef: 'Paragraph C' },
          { id: 'ra12_3', number: 3, type: 'completion', prompt: 'Pigment sacs creating rapid skin camouflage: ____', answer: 'chromatophores', acceptedAnswers: ['chromatophores'], explanation: 'Skin chromatophores expand or contract.', evidenceRef: 'Paragraph C' },
          { id: 'ra12_4', number: 4, type: 'completion', prompt: 'Total neuron count roughly equals that of a ____.', answer: 'dog', acceptedAnswers: ['dog'], explanation: 'Comparable to a dog.', evidenceRef: 'Paragraph A' },
          { id: 'ra12_5', number: 5, type: 'tfng', prompt: 'Octopuses live longer in captivity than in coral reefs.', answer: 'NOT GIVEN', explanation: 'Lifespan is not mentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_13_vertical_farming',
    title: 'Set 13 · Economics of Indoor Vertical Farms',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Can Stacked LED Greenhouses Feed Cities?',
        subtitle: 'Water efficiency, energy footprints, and crop limitations',
        paragraphs: [
          { label: 'A', text: 'Hydroponic and aeroponic indoor farms grow leafy greens in stacked trays inside warehouses, slashing water consumption by ninety-five percent compared with irrigated desert lettuce fields.' },
          { label: 'B', text: 'Because red and blue LEDs supply exact photosynthetic wavelengths year-round, crops avoid seasonal frosts and pesticide sprays.' },
          { label: 'C', text: 'However, artificial lighting and climate dehumidifiers demand heavy electricity; lifecycle analyses show indoor lettuce carries a higher carbon footprint than sunlit field produce unless powered by zero-carbon grids.' },
          { label: 'D', text: 'Furthermore, calorie-dense staples like wheat, maize, and rice require far too much photon energy per kilogram to become economically viable indoors anytime soon.' },
        ],
        questions: [
          { id: 'ra13_1', number: 1, type: 'completion', prompt: 'Water saved compared with desert fields: ____%', answer: '95', acceptedAnswers: ['95', 'ninety-five'], explanation: 'Slashing water by ninety-five percent.', evidenceRef: 'Paragraph A' },
          { id: 'ra13_2', number: 2, type: 'ynng', prompt: 'Indoor lettuce automatically emits less carbon than outdoor summer lettuce.', answer: 'NO', explanation: 'Carries higher footprint unless powered by clean grids.', evidenceRef: 'Paragraph C' },
          { id: 'ra13_3', number: 3, type: 'ynng', prompt: 'Wheat and rice are currently unprofitable to grow in vertical towers.', answer: 'YES', explanation: 'Require too much photon energy to be viable.', evidenceRef: 'Paragraph D' },
          { id: 'ra13_4', number: 4, type: 'completion', prompt: 'LED colours matched to plant photosynthesis: red and ____', answer: 'blue', acceptedAnswers: ['blue'], explanation: 'Red and blue LEDs.', evidenceRef: 'Paragraph B' },
          { id: 'ra13_5', number: 5, type: 'ynng', prompt: 'Consumers dislike the taste of hydroponic basil.', answer: 'NOT GIVEN', explanation: 'Consumer taste tests are omitted.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_14_library_alexandria',
    title: 'Set 14 · Recovering Carbonised Herculaneum Scrolls',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Virtual Unrolling of Vesuvius Papyri',
        subtitle: 'X-ray phase tomography and machine-learning ink detection',
        paragraphs: [
          { label: 'A', text: 'When Mount Vesuvius erupted in 79 CE, pyroclastic heat carbonised nearly 1,800 papyrus scrolls inside a villa at Herculaneum into fragile charcoal cylinders that crumble if touched.' },
          { label: 'B', text: 'Physicists now scan intact scrolls using synchrotron X-ray phase-contrast tomography, mapping hundreds of tightly wound interior papyrus layers virtually without unrolling a single fibre.' },
          { label: 'C', text: 'Because ancient Roman ink was carbon soot rather than metallic iron gall, ink matched the density of burnt papyrus—defeating standard X-rays until neural networks learned to spot subtle surface crackle textures.' },
          { label: 'D', text: 'Recent breakthroughs decoded entire columns of Epicurean philosophy discussing music, food, and pleasure for the first time in two millennia.' },
        ],
        questions: [
          { id: 'ra14_1', number: 1, type: 'completion', prompt: 'Approximate count of carbonised scrolls found: ____', answer: '1,800', acceptedAnswers: ['1800', '1,800'], explanation: 'Nearly 1,800 papyrus scrolls.', evidenceRef: 'Paragraph A' },
          { id: 'ra14_2', number: 2, type: 'tfng', prompt: 'Herculaneum scrolls were written with metallic iron-gall ink.', answer: 'FALSE', explanation: 'Ink was carbon soot rather than metallic iron gall.', evidenceRef: 'Paragraph C' },
          { id: 'ra14_3', number: 3, type: 'completion', prompt: 'Imaging facility used to map rolled layers: ____ X-ray', answer: 'synchrotron', acceptedAnswers: ['synchrotron'], explanation: 'Synchrotron X-ray phase-contrast tomography.', evidenceRef: 'Paragraph B' },
          { id: 'ra14_4', number: 4, type: 'completion', prompt: 'Philosophical school represented in newly read columns: ____', answer: 'Epicurean', acceptedAnswers: ['epicurean'], explanation: 'Columns of Epicurean philosophy.', evidenceRef: 'Paragraph D' },
          { id: 'ra14_5', number: 5, type: 'tfng', prompt: 'All 1,800 scrolls have already been completely translated.', answer: 'NOT GIVEN', explanation: 'Only recent decoded columns are noted.', evidenceRef: 'Paragraph D' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_15_coral_sounds',
    title: 'Set 15 · Acoustic Reef Restoration',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Calling Fish Home with Reef Soundscapes',
        subtitle: 'Acoustic enrichment on bleached coral skeletons',
        paragraphs: [
          { label: 'A', text: 'Healthy coral reefs are surprisingly noisy: snapping shrimp crackle like frying bacon while damselfish grunt and rasp, producing an underwater chorus audible kilometres offshore.' },
          { label: 'B', text: 'Pelagic fish larvae drifting in the open sea use these acoustic beacons to orient toward reef shelter once ready to settle.' },
          { label: 'C', text: 'When reefs bleach and die, they fall eerily silent, starving degraded rubble patches of grazing herbivore fish needed to scrub smothering seaweed off young coral.' },
          { label: 'D', text: 'In a Great Barrier Reef field trial, playing recordings of healthy reefs via underwater loudspeakers doubled juvenile damselfish settlement over forty days.' },
        ],
        questions: [
          { id: 'ra15_1', number: 1, type: 'completion', prompt: 'Crustaceans producing crackling reef sounds: snapping ____', answer: 'shrimp', acceptedAnswers: ['shrimp'], explanation: 'Snapping shrimp crackle.', evidenceRef: 'Paragraph A' },
          { id: 'ra15_2', number: 2, type: 'tfng', prompt: 'Bleached coral reefs emit louder sounds than healthy reefs.', answer: 'FALSE', explanation: 'Dead reefs fall eerily silent.', evidenceRef: 'Paragraph C' },
          { id: 'ra15_3', number: 3, type: 'completion', prompt: 'Duration of Great Barrier Reef loudspeaker trial: ____ days', answer: '40', acceptedAnswers: ['40', 'forty'], explanation: 'Over forty days.', evidenceRef: 'Paragraph D' },
          { id: 'ra15_4', number: 4, type: 'mcq', prompt: 'Why do degraded reefs need herbivore fish?', options: ['A. To eat snapping shrimp', 'B. To clear seaweed blocking baby coral', 'C. To cool seawater'], answer: 'B', explanation: 'Scrub smothering seaweed off young coral.', evidenceRef: 'Paragraph C' },
          { id: 'ra15_5', number: 5, type: 'tfng', prompt: 'Underwater speakers frighten away sharks near reefs.', answer: 'NOT GIVEN', explanation: 'Sharks are never mentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_16_fermentation',
    title: 'Set 16 · Precision Fermentation in Food Science',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Brewing Dairy Proteins Without Cows',
        subtitle: 'Microbial bioreactors, whey synthesis, and regulatory hurdles',
        paragraphs: [
          { label: 'A', text: 'Precision fermentation inserts cow-gene instructions for whey or casein proteins into harmless baker’s yeast, allowing stainless-steel bioreactors to brew molecularly identical dairy proteins from sugar and water.' },
          { label: 'B', text: 'Because yeast proteins melt and stretch like conventional cheese—unlike soy or almond substitutes—food technologists view the process as promising for baking and ice cream.' },
          { label: 'C', text: 'Pilot studies indicate animal-free whey lowers greenhouse emissions by roughly eighty percent compared with pasture cattle, though bioreactor electricity demand remains sensitive to clean power pricing.' },
          { label: 'D', text: 'Allergen warnings remain mandatory because the purified proteins still trigger reactions in people allergic to cow’s milk.' },
        ],
        questions: [
          { id: 'ra16_1', number: 1, type: 'completion', prompt: 'Microorganism programmed to brew dairy proteins: ____', answer: 'yeast', acceptedAnswers: ['yeast', "baker's yeast"], explanation: 'Inserted into harmless baker’s yeast.', evidenceRef: 'Paragraph A' },
          { id: 'ra16_2', number: 2, type: 'tfng', prompt: 'Precision-fermented whey is safe for people with milk-protein allergies.', answer: 'FALSE', explanation: 'Still triggers reactions in milk-allergic individuals.', evidenceRef: 'Paragraph D' },
          { id: 'ra16_3', number: 3, type: 'completion', prompt: 'Estimated emission drop vs cattle dairy: ____%', answer: '80', acceptedAnswers: ['80', 'eighty'], explanation: 'Roughly eighty percent.', evidenceRef: 'Paragraph C' },
          { id: 'ra16_4', number: 4, type: 'tfng', prompt: 'Fermented cheese melts better than almond-based alternatives.', answer: 'TRUE', explanation: 'Melts like conventional cheese unlike soy or almond.', evidenceRef: 'Paragraph B' },
          { id: 'ra16_5', number: 5, type: 'tfng', prompt: 'Supermarkets in Japan already ban precision-fermented ice cream.', answer: 'NOT GIVEN', explanation: 'Japanese retail policy is unmentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_17_typography',
    title: 'Set 17 · Legibility & Reading Speed Research',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'How Typeface Geometry Influences Reading',
        subtitle: 'Saccades, serif myths, and screen dyslexia studies',
        paragraphs: [
          { label: 'A', text: 'Contrary to folk wisdom, eye-tracking experiments show readers’ eyes do not glide smoothly across lines; instead, gaze leaps forward in jerky saccades lasting thirty milliseconds, pausing on fixations.' },
          { label: 'B', text: 'Controlled trials comparing serif and sans-serif fonts at standard book sizes consistently find negligible speed differences among fluent adults.' },
          { label: 'C', text: 'However, increasing inter-letter spacing slightly reduces visual crowding—especially helpful for children with developmental dyslexia who confuse mirrored shapes like b and d.' },
          { label: 'D', text: 'On low-resolution e-ink displays, generous x-height and open counters inside letters such as e and a prevent pixel blurring more reliably than ornamental strokes.' },
        ],
        questions: [
          { id: 'ra17_1', number: 1, type: 'tfng', prompt: 'Human eyes move continuously without pauses when reading a sentence.', answer: 'FALSE', explanation: 'Gaze leaps in jerky saccades pausing on fixations.', evidenceRef: 'Paragraph A' },
          { id: 'ra17_2', number: 2, type: 'tfng', prompt: 'Serif fonts make fluent adults read twenty percent faster than sans-serif.', answer: 'FALSE', explanation: 'Negligible speed differences.', evidenceRef: 'Paragraph B' },
          { id: 'ra17_3', number: 3, type: 'completion', prompt: 'Phenomenon eased by wider spacing between letters: visual ____', answer: 'crowding', acceptedAnswers: ['crowding'], explanation: 'Reduces visual crowding.', evidenceRef: 'Paragraph C' },
          { id: 'ra17_4', number: 4, type: 'completion', prompt: 'Jerky eye leaps across text are called ____.', answer: 'saccades', acceptedAnswers: ['saccades'], explanation: 'Called jerky saccades.', evidenceRef: 'Paragraph A' },
          { id: 'ra17_5', number: 5, type: 'tfng', prompt: 'Dark mode screens always halve reading comprehension.', answer: 'NOT GIVEN', explanation: 'Dark mode is not studied here.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_18_ant_architecture',
    title: 'Set 18 · Thermoregulation in Termite Mounds',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Passive Ventilation in Savanna Mounds',
        subtitle: 'Biomimetic cooling chimneys and diurnal airflow',
        paragraphs: [
          { label: 'A', text: 'Namibian Macrotermes termites cultivate subterranean fungus gardens requiring steady 30-degree warmth despite scorching 40-degree desert afternoons and chilly nights.' },
          { label: 'B', text: 'Rather than housing insects directly inside the tall mud spire, the tower acts as an external lung whose fluted surface channels outside temperature swings into gentle daily airflow.' },
          { label: 'C', text: 'During warm afternoons, outer sun-heated air rises along peripheral flutes while cooler air sinks down the central chimney, flushing stale carbon dioxide upward.' },
          { label: 'D', text: 'Architect Mick Pearce adapted this passive principle in Harare’s Eastgate Centre, cutting mechanical air-conditioning energy use by over thirty-five percent.' },
        ],
        questions: [
          { id: 'ra18_1', number: 1, type: 'completion', prompt: 'Target temperature needed for termite fungus gardens: ____ degrees', answer: '30', acceptedAnswers: ['30', 'thirty'], explanation: 'Steady 30-degree warmth.', evidenceRef: 'Paragraph A' },
          { id: 'ra18_2', number: 2, type: 'tfng', prompt: 'Termite colonies spend most of their time sleeping inside the upper mud spire.', answer: 'FALSE', explanation: 'Rather than housing insects directly, the tower acts as a lung.', evidenceRef: 'Paragraph B' },
          { id: 'ra18_3', number: 3, type: 'completion', prompt: 'Waste gas flushed outward by mound airflow: carbon ____', answer: 'dioxide', acceptedAnswers: ['dioxide'], explanation: 'Flushing stale carbon dioxide.', evidenceRef: 'Paragraph C' },
          { id: 'ra18_4', number: 4, type: 'completion', prompt: 'Energy saved at Eastgate Centre vs standard buildings: over ____%', answer: '35', acceptedAnswers: ['35', 'thirty-five'], explanation: 'Over thirty-five percent.', evidenceRef: 'Paragraph D' },
          { id: 'ra18_5', number: 5, type: 'tfng', prompt: 'Eastgate Centre cost twice as much to construct as normal offices.', answer: 'NOT GIVEN', explanation: 'Construction cost is omitted.', evidenceRef: 'Paragraph D' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_19_beavers',
    title: 'Set 19 · Beaver Dams & Flood Hydrology',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Ecosystem Engineers in Upstream Catchments',
        subtitle: 'Peak flood attenuation, wetland biodiversity, and agricultural friction',
        paragraphs: [
          { label: 'A', text: 'Reintroduced Eurasian beavers build leaky timber dams across narrow headwater streams, creating stepped ponds that store storm runoff temporarily.' },
          { label: 'B', text: 'Hydrological gauges in Devon showed beaver wetlands cut peak storm-flood discharge downstream by up to thirty percent while sustaining stream flow during summer droughts.' },
          { label: 'C', text: 'Slowed water also traps suspended agricultural nitrate and sediment behind wooden dams, improving downstream clarity for trout spawning.' },
          { label: 'D', text: 'Yet low-lying river farmers sometimes experience waterlogged fields or felled orchard trees—conflicts mitigated by installing flow-device pipes inside dams and protective wire mesh around trunks.' },
        ],
        questions: [
          { id: 'ra19_1', number: 1, type: 'completion', prompt: 'Peak downstream flood reduction measured in Devon: up to ____%', answer: '30', acceptedAnswers: ['30', 'thirty'], explanation: 'By up to thirty percent.', evidenceRef: 'Paragraph B' },
          { id: 'ra19_2', number: 2, type: 'completion', prompt: 'Fish species benefiting from cleaner spawning gravel: ____', answer: 'trout', acceptedAnswers: ['trout'], explanation: 'Clarity for trout spawning.', evidenceRef: 'Paragraph C' },
          { id: 'ra19_3', number: 3, type: 'tfng', prompt: 'Beaver ponds cause headwater streams to dry up faster in summer.', answer: 'FALSE', explanation: 'Sustaining stream flow during summer droughts.', evidenceRef: 'Paragraph B' },
          { id: 'ra19_4', number: 4, type: 'completion', prompt: 'Material wrapped around orchard trees to stop gnawing: ____ mesh', answer: 'wire', acceptedAnswers: ['wire'], explanation: 'Protective wire mesh around trunks.', evidenceRef: 'Paragraph D' },
          { id: 'ra19_5', number: 5, type: 'tfng', prompt: 'Beavers prefer living in deep saltwater estuaries.', answer: 'NOT GIVEN', explanation: 'Saltwater estuaries are not mentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_ac_20_lithium_clay',
    title: 'Set 20 · Direct Lithium Extraction Technologies',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Faster Battery Minerals from Salt Flats',
        subtitle: 'Evaporation ponds versus selective ion-exchange beads',
        paragraphs: [
          { label: 'A', text: 'Conventional South American lithium mining pumps underground brine into vast shallow pools, waiting twelve to eighteen months for desert sun to evaporate water and leave concentrated salts.' },
          { label: 'B', text: 'Direct Lithium Extraction (DLE) skips lengthy solar evaporation by pumping brine through columns packed with selective ceramic beads that latch exclusively onto lithium ions within hours.' },
          { label: 'C', text: 'Spent lithium-free brine can then be reinjected underground, reducing freshwater depletion and preserving fragile flamingo salt-lagoon habitats.' },
          { label: 'D', text: 'Engineers still caution that DLE chemistry must be tailored carefully to each salt flat because excess magnesium or silica can rapidly clog adsorption columns.' },
        ],
        questions: [
          { id: 'ra20_1', number: 1, type: 'completion', prompt: 'Maximum months needed by traditional evaporation pools: ____', answer: '18', acceptedAnswers: ['18', 'eighteen'], explanation: 'Twelve to eighteen months.', evidenceRef: 'Paragraph A' },
          { id: 'ra20_2', number: 2, type: 'completion', prompt: 'Material of selective DLE beads: ____', answer: 'ceramic', acceptedAnswers: ['ceramic'], explanation: 'Selective ceramic beads.', evidenceRef: 'Paragraph B' },
          { id: 'ra20_3', number: 3, type: 'tfng', prompt: 'DLE takes longer than solar evaporation ponds to isolate lithium.', answer: 'FALSE', explanation: 'Within hours vs 12–18 months.', evidenceRef: 'Paragraph B' },
          { id: 'ra20_4', number: 4, type: 'completion', prompt: 'Minerals alongside silica that clog DLE columns: ____', answer: 'magnesium', acceptedAnswers: ['magnesium'], explanation: 'Excess magnesium or silica.', evidenceRef: 'Paragraph D' },
          { id: 'ra20_5', number: 5, type: 'tfng', prompt: 'Flamingos feed exclusively on ceramic beads.', answer: 'FALSE', explanation: 'Reinjecting brine preserves flamingo habitats.', evidenceRef: 'Paragraph C' },
        ],
      },
    ],
  },
];

// 5 exclusive unseen Academic Reading sets for Full Mock Bundles #16-#20
export const MOCK_EXCLUSIVE_READING_AC: ReadingTest[] = [
  {
    id: 'mock_exc_rdg_ac_1',
    title: 'Exclusive Mock A · Atmospheric Rivers & Floodplains',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Rivers in the Sky',
        subtitle: 'Moisture corridors, mountain rain, and reservoir forecasting',
        paragraphs: [
          { label: 'A', text: 'Narrow corridors of concentrated water vapour—termed atmospheric rivers—transport more moisture than the Amazon River across mid-latitude oceans.' },
          { label: 'B', text: 'When these plumes strike coastal mountain ranges, forced uplift cools vapour into torrential rain, replenishing snowpack yet risking catastrophic levee breaches.' },
          { label: 'C', text: 'Forecast-informed reservoir operations now release excess dam water days before storms land, preventing downstream flooding without wasting summer irrigation reserves.' },
        ],
        questions: [
          { id: 'mra1_1', number: 1, type: 'tfng', prompt: 'Atmospheric rivers carry less water than the Amazon River.', answer: 'FALSE', explanation: 'Transport more moisture than the Amazon.', evidenceRef: 'Paragraph A' },
          { id: 'mra1_2', number: 2, type: 'completion', prompt: 'Landform forcing airborne vapour upward into rain: ____ ranges', answer: 'mountain', acceptedAnswers: ['mountain'], explanation: 'Coastal mountain ranges.', evidenceRef: 'Paragraph B' },
          { id: 'mra1_3', number: 3, type: 'tfng', prompt: 'Releasing dam water before storms wastes summer irrigation supply.', answer: 'FALSE', explanation: 'Forecast-informed releases avoid wasting summer reserves.', evidenceRef: 'Paragraph C' },
        ],
      },
    ],
  },
  {
    id: 'mock_exc_rdg_ac_2',
    title: 'Exclusive Mock B · Glass Sponge Reefs',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Living Fossils of the Continental Shelf',
        subtitle: 'Silica skeletons, nutrient filtering, and trawl protection',
        paragraphs: [
          { label: 'A', text: 'Thought extinct since the Jurassic era, vast reefs built by hexactinellid glass sponges were rediscovered off British Columbia in 1987.' },
          { label: 'B', text: 'These sponges extract dissolved silicic acid from seawater to weave intricate six-rayed silica scaffolding up to twenty metres tall.' },
          { label: 'C', text: 'Bottom-trawling fishing nets shatter fragile glass skeletons instantly, prompting marine sanctuaries that outlaw heavy dragged gear.' },
        ],
        questions: [
          { id: 'mra2_1', number: 1, type: 'completion', prompt: 'Year glass sponge reefs were rediscovered off Canada: ____', answer: '1987', acceptedAnswers: ['1987'], explanation: 'Rediscovered in 1987.', evidenceRef: 'Paragraph A' },
          { id: 'mra2_2', number: 2, type: 'completion', prompt: 'Maximum reef height: ____ metres', answer: '20', acceptedAnswers: ['20', 'twenty'], explanation: 'Up to twenty metres tall.', evidenceRef: 'Paragraph B' },
          { id: 'mra2_3', number: 3, type: 'tfng', prompt: 'Bottom-trawling nets help glass sponges reproduce faster.', answer: 'FALSE', explanation: 'Trawling nets shatter skeletons.', evidenceRef: 'Paragraph C' },
        ],
      },
    ],
  },
  {
    id: 'mock_exc_rdg_ac_3',
    title: 'Exclusive Mock C · History of Synthetic Indigo',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'From Tropical Plant Vats to Coal-Tar Chemistry',
        subtitle: 'Adolf von Baeyer’s synthesis and global agricultural shifts',
        paragraphs: [
          { label: 'A', text: 'For centuries, deep blue indigo dye depended on fermented leaves of Indigofera crops grown across South Asia and Central America.' },
          { label: 'B', text: 'After seventeen years of lab work, German chemist Adolf von Baeyer synthesised indigo from coal-tar intermediates in 1880, earning a Nobel Prize.' },
          { label: 'C', text: 'Within twenty years of commercial factory launch in 1897, synthetic indigo captured ninety percent of world demand, collapsing plantation exports.' },
        ],
        questions: [
          { id: 'mra3_1', number: 1, type: 'completion', prompt: 'Years von Baeyer spent synthesising indigo: ____', answer: '17', acceptedAnswers: ['17', 'seventeen'], explanation: 'After seventeen years.', evidenceRef: 'Paragraph B' },
          { id: 'mra3_2', number: 2, type: 'completion', prompt: 'Raw industrial feedstock used in synthetic dye: ____ tar', answer: 'coal', acceptedAnswers: ['coal'], explanation: 'From coal-tar intermediates.', evidenceRef: 'Paragraph B' },
          { id: 'mra3_3', number: 3, type: 'completion', prompt: 'Global share held by synthetic indigo two decades after 1897: ____%', answer: '90', acceptedAnswers: ['90', 'ninety'], explanation: 'Captured ninety percent.', evidenceRef: 'Paragraph C' },
        ],
      },
    ],
  },
  {
    id: 'mock_exc_rdg_ac_4',
    title: 'Exclusive Mock D · Lunar Lava Tubes',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Subsurface Shelters on the Moon',
        subtitle: 'Radiation shielding, thermal stability, and radar skylights',
        paragraphs: [
          { label: 'A', text: 'Exposed lunar plains swing from +120 degrees Celsius at noon to -130 at night while bombarding astronauts with cosmic radiation and micrometeorites.' },
          { label: 'B', text: 'Orbital radar has identified collapsed skylights opening into ancient basalt lava tubes dozens of metres wide beneath lunar maria.' },
          { label: 'C', text: 'Inside these rocky caverns, temperatures stay near a mild minus 20 degrees Celsius—making them prime candidates for permanent research habitats.' },
        ],
        questions: [
          { id: 'mra4_1', number: 1, type: 'completion', prompt: 'Daytime peak surface temperature on the Moon: ____ degrees', answer: '120', acceptedAnswers: ['120', '+120'], explanation: 'Swing from +120 degrees.', evidenceRef: 'Paragraph A' },
          { id: 'mra4_2', number: 2, type: 'completion', prompt: 'Steady temperature inside lava tubes: minus ____ degrees', answer: '20', acceptedAnswers: ['20', 'twenty'], explanation: 'Near minus 20 degrees.', evidenceRef: 'Paragraph C' },
          { id: 'mra4_3', number: 3, type: 'tfng', prompt: 'Lava tubes experience harsher radiation than the open lunar surface.', answer: 'FALSE', explanation: 'Caverns shelter from cosmic radiation.', evidenceRef: 'Paragraph A-C' },
        ],
      },
    ],
  },
  {
    id: 'mock_exc_rdg_ac_5',
    title: 'Exclusive Mock E · Early Mechanical Calculators',
    mode: 'academic',
    passages: [
      {
        passageNumber: 1,
        title: 'Pascal’s Gears and Babbage’s Engine',
        subtitle: 'Carry mechanisms and the birth of programmable tables',
        paragraphs: [
          { label: 'A', text: 'In 1642, nineteen-year-old Blaise Pascal built the Pascaline—a brass spoked-wheel adder engineered to spare his father tedious French tax arithmetic.' },
          { label: 'B', text: 'Two centuries later, Charles Babbage noted printing errors riddled maritime logarithm tables, inspiring his Difference Engine powered by precision steel gears.' },
          { label: 'C', text: 'Although Babbage’s full Analytical Engine went unbuilt during his lifetime, Ada Lovelace authored its first published algorithm for computing Bernoulli numbers.' },
        ],
        questions: [
          { id: 'mra5_1', number: 1, type: 'completion', prompt: 'Age of Blaise Pascal when he invented the Pascaline: ____', answer: '19', acceptedAnswers: ['19', 'nineteen'], explanation: 'Nineteen-year-old Pascal.', evidenceRef: 'Paragraph A' },
          { id: 'mra5_2', number: 2, type: 'completion', prompt: 'Mathematician who wrote the Analytical Engine’s first algorithm: Ada ____', answer: 'Lovelace', acceptedAnswers: ['lovelace'], explanation: 'Ada Lovelace authored it.', evidenceRef: 'Paragraph C' },
          { id: 'mra5_3', number: 3, type: 'tfng', prompt: 'Babbage completed and sold thousands of Analytical Engines.', answer: 'FALSE', explanation: 'Went unbuilt during his lifetime.', evidenceRef: 'Paragraph C' },
        ],
      },
    ],
  },
];
