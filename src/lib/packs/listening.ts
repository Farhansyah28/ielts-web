import { ListeningTest } from '../types';

export const STARTER_LISTENING_SETS: ListeningTest[] = [
  {
    id: 'starter_listening_edinburgh',
    title: 'Set 1 · Old Town Guesthouse & Arthur’s Seat',
    topic: 'Guesthouse Booking & Volcanic Geology',
    parts: [
      {
        partNumber: 1,
        title: 'Part 1 · Old Town Guesthouse Booking',
        context:
          'A student phones a guesthouse near the Royal Mile in Edinburgh to book accommodation for her summer course.',
        speakers: [
          { name: 'Fiona', gender: 'female', accent: 'en-GB' },
          { name: 'Claire', gender: 'female', accent: 'en-AU' },
        ],
        script: [
          { speaker: 'Fiona', text: 'Good morning, Meadows View Guesthouse, Fiona speaking. How can I help you?' },
          { speaker: 'Claire', text: 'Hi Fiona, I am attending a summer seminar at the University of Edinburgh and need a quiet room for six nights starting on the fourteenth of July.' },
          { speaker: 'Fiona', text: 'Let me check our availability. We have a standard single room overlooking the courtyard, or a larger studio on the third floor. The studio was £85 a night, though for July we have reduced it to £72 including breakfast.' },
          { speaker: 'Claire', text: 'The studio sounds lovely. Does it have a desk and reliable Wi-Fi?' },
          { speaker: 'Fiona', text: 'Yes, both. Just remember we do not have a lift, because the building dates back to 1840. Also, check-in closes at nine thirty in the evening unless you request a key-box code.' },
          { speaker: 'Claire', text: 'My train arrives at Waverley Station around eight, so I will be fine. My surname is Callahan, spelt C-A-L-L-A-H-A-N.' },
          { speaker: 'Fiona', text: 'Lovely, Miss Callahan. And could you note down our postcode for the taxi? It is EH8 9YL.' },
        ],
        questions: [
          { id: 'l1_1', number: 1, type: 'completion', prompt: 'Arrival date requested: ____ July', answer: '14th', acceptedAnswers: ['14', 'fourteenth', '14th'], explanation: 'Claire asks for six nights starting on the fourteenth of July.', evidenceRef: 'Part 1 · Line 2' },
          { id: 'l1_2', number: 2, type: 'completion', prompt: 'Discounted nightly studio rate: £____', answer: '72', acceptedAnswers: ['72', '£72', 'seventy-two'], explanation: '£85 is a distractor; Fiona says it was reduced to £72.', evidenceRef: 'Part 1 · Line 3' },
          { id: 'l1_3', number: 3, type: 'mcq', prompt: 'Why is there no lift in the guesthouse?', options: ['A. Currently closed for repairs', 'B. The building dates back to 1840', 'C. Guests prefer the courtyard stairs'], answer: 'B', explanation: 'The building dates back to 1840.', evidenceRef: 'Part 1 · Line 5' },
          { id: 'l1_4', number: 4, type: 'completion', prompt: 'Guest surname: ____', answer: 'Callahan', acceptedAnswers: ['callahan'], explanation: 'Spelt C-A-L-L-A-H-A-N.', evidenceRef: 'Part 1 · Line 6' },
          { id: 'l1_5', number: 5, type: 'completion', prompt: 'Guesthouse postcode: ____', answer: 'EH8 9YL', acceptedAnswers: ['eh8 9yl', 'eh89yl'], explanation: 'Fiona gives postcode EH8 9YL.', evidenceRef: 'Part 1 · Line 7' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Volcanic Geology of Arthur’s Seat',
        context: 'A geography lecture on the formation and conservation of Arthur’s Seat.',
        speakers: [{ name: 'Prof. Alistair', gender: 'male', accent: 'en-GB' }],
        script: [
          { speaker: 'Prof. Alistair', text: 'Today we turn to one of Britain’s best-preserved urban volcanoes: Arthur’s Seat, rising 251 metres above central Edinburgh.' },
          { speaker: 'Prof. Alistair', text: 'This hill owes its silhouette to volcanic activity roughly 340 million years ago during the Carboniferous period.' },
          { speaker: 'Prof. Alistair', text: 'Glacial erosion during the Ice Age scraped away softer rock, leaving harder basalt ridges exposed—a classic crag-and-tail formation.' },
          { speaker: 'Prof. Alistair', text: 'Over two million visitors walk these trails annually. Rather than paving the summit, rangers install local stone steps and restrict off-trail cycling.' },
        ],
        questions: [
          { id: 'l1_6', number: 6, type: 'completion', prompt: 'Height above central city: ____ metres', answer: '251', acceptedAnswers: ['251'], explanation: 'Rising 251 metres.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l1_7', number: 7, type: 'completion', prompt: 'Geological period: ____', answer: 'Carboniferous', acceptedAnswers: ['carboniferous'], explanation: 'During the Carboniferous period.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'l1_8', number: 8, type: 'short_answer', prompt: 'What material is used for trail steps? (TWO WORDS)', answer: 'local stone', acceptedAnswers: ['local stone', 'stone'], explanation: 'Rangers install local stone steps.', evidenceRef: 'Part 4 · Line 4' },
        ],
      },
    ],
  },
  {
    id: 'starter_listening_fringe_kelp',
    title: 'Set 2 · Fringe Volunteer & North Sea Kelp',
    topic: 'Festival Registration & Marine Ecology',
    parts: [
      {
        partNumber: 1,
        title: 'Part 1 · Festival Volunteer Induction',
        context: 'A student calls a festival volunteer desk to confirm her shift schedule.',
        speakers: [
          { name: 'Liam', gender: 'male', accent: 'en-GB' },
          { name: 'Maya', gender: 'female', accent: 'en-GB' },
        ],
        script: [
          { speaker: 'Liam', text: 'Festival Volunteer Office, Liam speaking. How can I help?' },
          { speaker: 'Maya', text: 'Hi Liam, I signed up online yesterday to help as a venue usher during August.' },
          { speaker: 'Liam', text: 'We planned orientation for Monday the fourth, actually wait—the hall is booked, so induction is Tuesday the fifth of August at ten a.m. Come to Assembly Hall on Mound Place and bring a waterproof jacket.' },
          { speaker: 'Maya', text: 'Do volunteers receive a meal allowance?' },
          { speaker: 'Liam', text: 'For shifts over six hours we provide a £12 voucher for the staff canteen, plus free entry to weekday matinee shows.' },
        ],
        questions: [
          { id: 'l2_1', number: 1, type: 'completion', prompt: 'Updated induction day: ____ 5th August', answer: 'Tuesday', acceptedAnswers: ['tuesday'], explanation: 'Liam corrects Monday to Tuesday the fifth.', evidenceRef: 'Part 1 · Line 3' },
          { id: 'l2_2', number: 2, type: 'completion', prompt: 'Venue street: ____ Place', answer: 'Mound', acceptedAnswers: ['mound'], explanation: 'Assembly Hall on Mound Place.', evidenceRef: 'Part 1 · Line 3' },
          { id: 'l2_3', number: 3, type: 'completion', prompt: 'Item to bring: waterproof ____', answer: 'jacket', acceptedAnswers: ['jacket'], explanation: 'Bring a waterproof jacket.', evidenceRef: 'Part 1 · Line 3' },
          { id: 'l2_4', number: 4, type: 'completion', prompt: 'Canteen voucher for long shifts: £____', answer: '12', acceptedAnswers: ['12'], explanation: '£12 canteen voucher.', evidenceRef: 'Part 1 · Line 5' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Restoring Cold-Water Kelp Forests',
        context: 'A marine biology lecture on kelp restoration.',
        speakers: [{ name: 'Dr. Fraser', gender: 'female', accent: 'en-GB' }],
        script: [
          { speaker: 'Dr. Fraser', text: 'Rising sea temperatures—about 1.4 degrees Celsius locally—have thinned kelp beds in shallower bays.' },
          { speaker: 'Dr. Fraser', text: 'Marine ecologists are now testing green gravel: small pebbles seeded with kelp spores in a hatchery and scattered from boats.' },
          { speaker: 'Dr. Fraser', text: 'Trials in Argyll showed sixty-five percent survival after nine months, protecting fragile coastal saltmarshes from winter surges.' },
        ],
        questions: [
          { id: 'l2_5', number: 5, type: 'completion', prompt: 'Local sea warming: ____ degrees Celsius', answer: '1.4', acceptedAnswers: ['1.4'], explanation: '1.4 degrees Celsius locally.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l2_6', number: 6, type: 'completion', prompt: 'Technique using seeded pebbles: green ____', answer: 'gravel', acceptedAnswers: ['gravel'], explanation: 'Called green gravel.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'l2_7', number: 7, type: 'completion', prompt: 'Argyll 9-month survival rate: ____%', answer: '65', acceptedAnswers: ['65', 'sixty-five'], explanation: 'Sixty-five percent survival.', evidenceRef: 'Part 4 · Line 3' },
          { id: 'l2_8', number: 8, type: 'completion', prompt: 'Habitats shielded from waves: coastal ____', answer: 'saltmarshes', acceptedAnswers: ['saltmarshes'], explanation: 'Protects coastal saltmarshes.', evidenceRef: 'Part 4 · Line 3' },
        ],
      },
    ],
  },
  {
    id: 'starter_listening_tutorial_viaduct',
    title: 'Set 3 · Dissertation Tutorial & Railway Viaduct',
    topic: 'Academic Discussion & Concrete Bridge Engineering',
    parts: [
      {
        partNumber: 3,
        title: 'Part 3 · Urban Transport Survey Review',
        context: 'Two students discuss survey methodology with their tutor.',
        speakers: [
          { name: 'Dr. Patel', gender: 'male', accent: 'en-GB' },
          { name: 'Hannah', gender: 'female', accent: 'en-GB' },
          { name: 'Ben', gender: 'male', accent: 'en-AU' },
        ],
        script: [
          { speaker: 'Hannah', text: 'We collected 180 responses last week, though nearly seventy percent were morning students, which skews our age distribution.' },
          { speaker: 'Ben', text: 'So Friday we are interviewing shift workers outside the hospital and cutting repetitive questions to keep completion under four minutes.' },
          { speaker: 'Dr. Patel', text: 'Cite the Transport Scotland statistical bulletin instead of blogs, and send me your draft tables by next Wednesday.' },
        ],
        questions: [
          { id: 'l3_1', number: 1, type: 'mcq', prompt: 'What flaw appeared in the first 180 survey answers?', options: ['A. Too few online clicks', 'B. Morning students were overrepresented', 'C. Missing map scales'], answer: 'B', explanation: '70% were morning students.', evidenceRef: 'Part 3 · Line 1' },
          { id: 'l3_2', number: 2, type: 'completion', prompt: 'New group interviewed outside hospital: ____ workers', answer: 'shift', acceptedAnswers: ['shift'], explanation: 'Interviewing shift workers.', evidenceRef: 'Part 3 · Line 2' },
          { id: 'l3_3', number: 3, type: 'completion', prompt: 'Target survey duration: under ____ minutes', answer: '4', acceptedAnswers: ['4', 'four'], explanation: 'Under four minutes.', evidenceRef: 'Part 3 · Line 2' },
          { id: 'l3_4', number: 4, type: 'completion', prompt: 'Deadline for draft tables: next ____', answer: 'Wednesday', acceptedAnswers: ['wednesday'], explanation: 'Send draft tables by next Wednesday.', evidenceRef: 'Part 3 · Line 3' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Concrete Railway Viaducts',
        context: 'An engineering lecture on early unreinforced concrete bridges.',
        speakers: [{ name: 'Prof. Alistair', gender: 'male', accent: 'en-GB' }],
        script: [
          { speaker: 'Prof. Alistair', text: 'Completed in 1901, the viaduct has 21 sweeping arches made from mass concrete without internal steel rods, because granite was too brittle and costly.' },
          { speaker: 'Prof. Alistair', text: 'Modern ultrasonic inspections confirm the viaduct carries heavy trains with minimal fatigue.' },
        ],
        questions: [
          { id: 'l3_5', number: 5, type: 'completion', prompt: 'Number of arches: ____', answer: '21', acceptedAnswers: ['21'], explanation: '21 sweeping arches.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l3_6', number: 6, type: 'completion', prompt: 'Rejected stone due to cost: ____', answer: 'granite', acceptedAnswers: ['granite'], explanation: 'Granite was too brittle and costly.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l3_7', number: 7, type: 'completion', prompt: 'Omitted metal reinforcement: ____ rods', answer: 'steel', acceptedAnswers: ['steel'], explanation: 'Without internal steel rods.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l3_8', number: 8, type: 'completion', prompt: 'Inspection method used today: ____', answer: 'ultrasonic', acceptedAnswers: ['ultrasonic'], explanation: 'Regular ultrasonic inspections.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_04_swimming_club',
    title: 'Set 4 · Community Aquatics Centre & Bioluminescence',
    topic: 'Membership Sign-Up & Deep-Sea Light',
    parts: [
      {
        partNumber: 1,
        title: 'Part 1 · Aquatics Centre Membership',
        context: 'A caller enquires about evening lane swimming.',
        speakers: [
          { name: 'Rachel', gender: 'female', accent: 'en-AU' },
          { name: 'David', gender: 'male', accent: 'en-GB' },
        ],
        script: [
          { speaker: 'David', text: 'Harbourside Aquatics, David speaking.' },
          { speaker: 'Rachel', text: 'Hi, I would like to join the evening adult lap sessions. Is the fee £45 a month?' },
          { speaker: 'David', text: 'That is the all-day tier. Off-peak after 7 p.m. is £32 a month, and lockers take a refundable £1 coin or padlock—bring a silicone cap as well.' },
          { speaker: 'Rachel', text: 'Great, my address is 18 Cedar Avenue, spelt C-E-D-A-R.' },
        ],
        questions: [
          { id: 'l4_1', number: 1, type: 'completion', prompt: 'Monthly fee for sessions after 7 p.m.: £____', answer: '32', acceptedAnswers: ['32'], explanation: '£45 is all-day; after 7 p.m. is £32.', evidenceRef: 'Part 1 · Line 3' },
          { id: 'l4_2', number: 2, type: 'completion', prompt: 'Required headwear: silicone ____', answer: 'cap', acceptedAnswers: ['cap'], explanation: 'Bring a silicone cap.', evidenceRef: 'Part 1 · Line 3' },
          { id: 'l4_3', number: 3, type: 'completion', prompt: 'Street name: 18 ____ Avenue', answer: 'Cedar', acceptedAnswers: ['cedar'], explanation: 'Spelt C-E-D-A-R.', evidenceRef: 'Part 1 · Line 4' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Ocean Bioluminescence',
        context: 'A marine biology talk on light-producing organisms.',
        speakers: [{ name: 'Dr. Lin', gender: 'female', accent: 'en-US' }],
        script: [
          { speaker: 'Dr. Lin', text: 'Below 200 metres, sunlight fades into the mesopelagic twilight zone, where roughly seventy-six percent of marine animals generate their own light.' },
          { speaker: 'Dr. Lin', text: 'The chemical reaction combines a compound called luciferin with oxygen, catalysed by an enzyme known as luciferase, releasing blue-green photons with almost zero waste heat.' },
          { speaker: 'Dr. Lin', text: 'Lanternfish use belly light organs for counter-illumination—matching faint overhead daylight so predators below cannot spot their dark silhouette.' },
        ],
        questions: [
          { id: 'l4_4', number: 4, type: 'completion', prompt: 'Depth where twilight zone begins: ____ metres', answer: '200', acceptedAnswers: ['200'], explanation: 'Below 200 metres.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l4_5', number: 5, type: 'completion', prompt: 'Percentage of light-making deep animals: ____%', answer: '76', acceptedAnswers: ['76', 'seventy-six'], explanation: 'Roughly seventy-six percent.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l4_6', number: 6, type: 'completion', prompt: 'Enzyme driving the light reaction: ____', answer: 'luciferase', acceptedAnswers: ['luciferase'], explanation: 'Catalysed by luciferase.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_05_botanical_tour',
    title: 'Set 5 · Desert Oasis Resort & Honeybee Navigation',
    topic: 'Eco-Lodge Tour & Insect Cognition',
    parts: [
      {
        partNumber: 2,
        title: 'Part 2 · Canyon Eco-Lodge Orientation',
        context: 'A guide briefs new guests at a desert conservation lodge.',
        speakers: [{ name: 'Sam', gender: 'male', accent: 'en-AU' }],
        script: [
          { speaker: 'Sam', text: 'Welcome to Redgum Lodge. Sunrise jeep tours leave at 5:45 a.m.—not 6:15 as printed on last season’s brochure.' },
          { speaker: 'Sam', text: 'Solar batteries power the cabins until midnight, after which air conditioning switches to low fan mode. Please wear sturdy hiking boots on the sandstone ridge because loose gravel can be slippery.' },
        ],
        questions: [
          { id: 'l5_1', number: 1, type: 'completion', prompt: 'Actual departure time for sunrise tour: ____ a.m.', answer: '5:45', acceptedAnswers: ['5.45', '5:45'], explanation: '6:15 is outdated brochure info; actual time is 5:45.', evidenceRef: 'Part 2 · Line 1' },
          { id: 'l5_2', number: 2, type: 'completion', prompt: 'Footwear advised for sandstone ridge: hiking ____', answer: 'boots', acceptedAnswers: ['boots'], explanation: 'Wear sturdy hiking boots.', evidenceRef: 'Part 2 · Line 2' },
          { id: 'l5_3', number: 3, type: 'mcq', prompt: 'What happens to cabin air conditioning after midnight?', options: ['A. It turns off completely', 'B. It shifts to low fan mode', 'C. Solar generators boost cooling'], answer: 'B', explanation: 'Switches to low fan mode after midnight.', evidenceRef: 'Part 2 · Line 2' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · How Honeybees Measure Distance',
        context: 'A lecture on insect optic flow experiments.',
        speakers: [{ name: 'Dr. Nair', gender: 'female', accent: 'en-GB' }],
        script: [
          { speaker: 'Dr. Nair', text: 'For decades biologists assumed honeybees measured flight distance by counting wingbeats or energy spent.' },
          { speaker: 'Dr. Nair', text: 'When researchers trained bees to fly through narrow striped tunnels only 12 centimetres wide, the bees performed waggle dances signalling distances far longer than actual flight length.' },
          { speaker: 'Dr. Nair', text: 'This proved bees rely on optic flow—the speed at which visual textures sweep across their compound eyes.' },
        ],
        questions: [
          { id: 'l5_4', number: 4, type: 'completion', prompt: 'Width of striped experimental tunnel: ____ cm', answer: '12', acceptedAnswers: ['12', 'twelve'], explanation: 'Tunnels only 12 centimetres wide.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'l5_5', number: 5, type: 'short_answer', prompt: 'What visual mechanism guides bee distance estimates? (TWO WORDS)', answer: 'optic flow', acceptedAnswers: ['optic flow'], explanation: 'Bees rely on optic flow.', evidenceRef: 'Part 4 · Line 3' },
          { id: 'l5_6', number: 6, type: 'completion', prompt: 'Behaviour used by bees to report distance: ____ dance', answer: 'waggle', acceptedAnswers: ['waggle'], explanation: 'Bees performed waggle dances.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_06_bicycle_repair',
    title: 'Set 6 · Bike Workshop Booking & Coffee Roasting',
    topic: 'Repair Shop & Food Chemistry',
    parts: [
      {
        partNumber: 1,
        title: 'Part 1 · Cycle Repair Booking',
        context: 'A cyclist calls a neighbourhood workshop.',
        speakers: [
          { name: 'Tom', gender: 'male', accent: 'en-GB' },
          { name: 'Nina', gender: 'female', accent: 'en-US' },
        ],
        script: [
          { speaker: 'Tom', text: 'Spoke & Sprocket Repairs, Tom speaking.' },
          { speaker: 'Nina', text: 'My rear brake cable snapped this morning. Can I drop the bike off today?' },
          { speaker: 'Tom', text: 'Sure, a full gear-and-brake service is £58, or just replacing the rear cable costs £19. Drop it at our back workshop on Birch Lane before 4 p.m.' },
        ],
        questions: [
          { id: 'l6_1', number: 1, type: 'completion', prompt: 'Part broken on the caller’s bike: rear ____ cable', answer: 'brake', acceptedAnswers: ['brake'], explanation: 'Rear brake cable snapped.', evidenceRef: 'Part 1 · Line 2' },
          { id: 'l6_2', number: 2, type: 'completion', prompt: 'Cost for cable replacement only: £____', answer: '19', acceptedAnswers: ['19'], explanation: '£58 is full service; cable only is £19.', evidenceRef: 'Part 1 · Line 3' },
          { id: 'l6_3', number: 3, type: 'completion', prompt: 'Workshop street: ____ Lane', answer: 'Birch', acceptedAnswers: ['birch'], explanation: 'Back workshop on Birch Lane.', evidenceRef: 'Part 1 · Line 3' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Chemistry of Coffee Roasting',
        context: 'A food science lecture on aroma development.',
        speakers: [{ name: 'Prof. Rossi', gender: 'male', accent: 'en-GB' }],
        script: [
          { speaker: 'Prof. Rossi', text: 'Green coffee beans smell grassy until roasted around 195 degrees Celsius, when the first crack occurs as internal steam fractures the bean cell wall.' },
          { speaker: 'Prof. Rossi', text: 'Between 150 and 200 degrees, the Maillard reaction pairs amino acids with reducing sugars to create hundreds of nutty and caramelised aromatic compounds.' },
          { speaker: 'Prof. Rossi', text: 'Pushing past 225 degrees triggers rapid pyrolysis, giving dark roasts a smoky bitterness while erasing delicate floral acidity.' },
        ],
        questions: [
          { id: 'l6_4', number: 4, type: 'completion', prompt: 'Temperature of first crack: ____ degrees Celsius', answer: '195', acceptedAnswers: ['195'], explanation: 'First crack around 195 degrees Celsius.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l6_5', number: 5, type: 'completion', prompt: 'Chemical reaction creating nutty aromas: ____ reaction', answer: 'Maillard', acceptedAnswers: ['maillard'], explanation: 'The Maillard reaction.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'l6_6', number: 6, type: 'completion', prompt: 'Process above 225 degrees causing smokiness: ____', answer: 'pyrolysis', acceptedAnswers: ['pyrolysis'], explanation: 'Triggers rapid pyrolysis.', evidenceRef: 'Part 4 · Line 3' },
        ],
      },
    ],
  },
  {
    id: 'lst_07_art_museum',
    title: 'Set 7 · Modern Art Gallery & Silk Road Paper',
    topic: 'Museum Audio Guide & Ancient Papermaking',
    parts: [
      {
        partNumber: 2,
        title: 'Part 2 · Riverside Gallery Visitor Brief',
        context: 'A curator welcomes schoolteachers to a new sculpture wing.',
        speakers: [{ name: 'Clara', gender: 'female', accent: 'en-GB' }],
        script: [
          { speaker: 'Clara', text: 'Entry to the permanent collection is free, though the glass pavilion exhibition charges £9 for adults—actually teachers enter free with school ID.' },
          { speaker: 'Clara', text: 'Sketching with dry graphite pencils is encouraged in Room 4, while ink pens and flash photography are prohibited near light-sensitive tapestries.' },
        ],
        questions: [
          { id: 'l7_1', number: 1, type: 'completion', prompt: 'Glass pavilion ticket price for general adults: £____', answer: '9', acceptedAnswers: ['9'], explanation: 'Charges £9 for adults.', evidenceRef: 'Part 2 · Line 1' },
          { id: 'l7_2', number: 2, type: 'completion', prompt: 'Room where pencil sketching is welcome: Room ____', answer: '4', acceptedAnswers: ['4', 'four'], explanation: 'Encouraged in Room 4.', evidenceRef: 'Part 2 · Line 2' },
          { id: 'l7_3', number: 3, type: 'mcq', prompt: 'What is banned near the tapestries?', options: ['A. Graphite pencils', 'B. Audio headphones', 'C. Flash photography and ink pens'], answer: 'C', explanation: 'Ink pens and flash photography are prohibited.', evidenceRef: 'Part 2 · Line 2' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Early Paper Travel Along the Silk Road',
        context: 'A history lecture on paper diffusion from China to Samarkand.',
        speakers: [{ name: 'Dr. Malik', gender: 'male', accent: 'en-GB' }],
        script: [
          { speaker: 'Dr. Malik', text: 'Archaeological fragments excavated along desert watchtowers show early Han-era paper used hemp fibres and discarded fishing nets long before wood pulp existed.' },
          { speaker: 'Dr. Malik', text: 'By the eighth century, workshops in Samarkand perfected linen-rag paper coated with starch paste, producing a smooth glossy sheet resistant to ink bleeding.' },
        ],
        questions: [
          { id: 'l7_4', number: 4, type: 'completion', prompt: 'Early Chinese paper combined hemp with old fishing ____', answer: 'nets', acceptedAnswers: ['nets'], explanation: 'Used hemp fibres and discarded fishing nets.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l7_5', number: 5, type: 'completion', prompt: 'Central Asian city famous for 8th-century paper: ____', answer: 'Samarkand', acceptedAnswers: ['samarkand'], explanation: 'Workshops in Samarkand.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'l7_6', number: 6, type: 'completion', prompt: 'Coating applied to stop ink bleeding: ____ paste', answer: 'starch', acceptedAnswers: ['starch'], explanation: 'Coated with starch paste.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_08_psychology_lab',
    title: 'Set 8 · Memory Experiment & Urban Heat Islands',
    topic: 'Student Lab Project & Climate Architecture',
    parts: [
      {
        partNumber: 3,
        title: 'Part 3 · Psychology Lab Pilot Study',
        context: 'Two undergraduates plan a sleep-and-recall study.',
        speakers: [
          { name: 'Mia', gender: 'female', accent: 'en-US' },
          { name: 'Owen', gender: 'male', accent: 'en-GB' },
        ],
        script: [
          { speaker: 'Mia', text: 'We planned to recruit 40 volunteers, but Professor Hall suggested 60 split evenly between morning and evening recall tests.' },
          { speaker: 'Owen', text: 'Right, and participants must avoid caffeine for six hours before the afternoon quiz so stimulation does not skew reaction speed.' },
          { speaker: 'Mia', text: 'Instead of word pairs, we will test spatial grids on a tablet because visual memory is less sensitive to native language differences.' },
        ],
        questions: [
          { id: 'l8_1', number: 1, type: 'completion', prompt: 'Revised number of volunteers recommended: ____', answer: '60', acceptedAnswers: ['60'], explanation: '40 was initial plan; Prof Hall suggested 60.', evidenceRef: 'Part 3 · Line 1' },
          { id: 'l8_2', number: 2, type: 'completion', prompt: 'Hours volunteers must avoid caffeine: ____', answer: '6', acceptedAnswers: ['6', 'six'], explanation: 'Avoid caffeine for six hours.', evidenceRef: 'Part 3 · Line 2' },
          { id: 'l8_3', number: 3, type: 'completion', prompt: 'Memory task chosen: spatial ____', answer: 'grids', acceptedAnswers: ['grids'], explanation: 'Test spatial grids on a tablet.', evidenceRef: 'Part 3 · Line 3' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Cooling Urban Heat Islands',
        context: 'An environmental engineering lecture.',
        speakers: [{ name: 'Dr. Gomez', gender: 'female', accent: 'en-US' }],
        script: [
          { speaker: 'Dr. Gomez', text: 'Dense asphalt absorbs up to ninety percent of incoming solar radiation, making city centres three to five degrees warmer at night than nearby farmland.' },
          { speaker: 'Dr. Gomez', text: 'High-albedo reflective roof coatings bounce solar energy back into space, while street-level bioswales cool air through plant evapotranspiration.' },
        ],
        questions: [
          { id: 'l8_4', number: 4, type: 'completion', prompt: 'Max night temperature gap vs farmland: ____ degrees', answer: '5', acceptedAnswers: ['5', 'five'], explanation: 'Three to five degrees warmer.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l8_5', number: 5, type: 'completion', prompt: 'Property of reflective roofs: high-____', answer: 'albedo', acceptedAnswers: ['albedo'], explanation: 'High-albedo reflective roof coatings.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'l8_6', number: 6, type: 'completion', prompt: 'Cooling process from street plants: ____', answer: 'evapotranspiration', acceptedAnswers: ['evapotranspiration'], explanation: 'Cool air through evapotranspiration.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_09_pet_adoption',
    title: 'Set 9 · Animal Shelter Foster & Glider Flight',
    topic: 'Pet Fostering & Aerodynamics',
    parts: [
      {
        partNumber: 1,
        title: 'Part 1 · Dog Fostering Application',
        context: 'An applicant phones an animal rescue charity.',
        speakers: [
          { name: 'Sophie', gender: 'female', accent: 'en-AU' },
          { name: 'Mark', gender: 'male', accent: 'en-AU' },
        ],
        script: [
          { speaker: 'Mark', text: 'Oakwood Animal Rescue, Mark speaking.' },
          { speaker: 'Sophie', text: 'Hi, I want to foster a small terrier for three weeks while I work from home.' },
          { speaker: 'Mark', text: 'We supply dry kibble and harnesses free of charge. Before matching, a volunteer inspects your garden fence to verify it is at least 1.2 metres high.' },
          { speaker: 'Sophie', text: 'My fence is 1.5 metres, and the best time for a home check is Thursday morning.' },
        ],
        questions: [
          { id: 'l9_1', number: 1, type: 'completion', prompt: 'Length of foster stay requested: ____ weeks', answer: '3', acceptedAnswers: ['3', 'three'], explanation: 'Foster for three weeks.', evidenceRef: 'Part 1 · Line 2' },
          { id: 'l9_2', number: 2, type: 'completion', prompt: 'Minimum garden fence height required: ____ metres', answer: '1.2', acceptedAnswers: ['1.2'], explanation: '1.5 is her fence; minimum required is 1.2.', evidenceRef: 'Part 1 · Line 3' },
          { id: 'l9_3', number: 3, type: 'completion', prompt: 'Preferred day for home inspection: ____', answer: 'Thursday', acceptedAnswers: ['thursday'], explanation: 'Thursday morning.', evidenceRef: 'Part 1 · Line 4' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Soaring Mechanics of Albatrosses',
        context: 'A zoology lecture on dynamic soaring.',
        speakers: [{ name: 'Prof. Ward', gender: 'male', accent: 'en-GB' }],
        script: [
          { speaker: 'Prof. Ward', text: 'Wandering albatrosses boast wingspans reaching 3.5 metres and can travel 10,000 kilometres without a single sustained flapping bout.' },
          { speaker: 'Prof. Ward', text: 'They harvest energy from wind shear—the vertical speed gradient just above ocean waves—using a shoulder tendon lock that keeps wings rigid effortlessly.' },
        ],
        questions: [
          { id: 'l9_4', number: 4, type: 'completion', prompt: 'Maximum wingspan of wandering albatross: ____ metres', answer: '3.5', acceptedAnswers: ['3.5'], explanation: 'Wingspans reaching 3.5 metres.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l9_5', number: 5, type: 'short_answer', prompt: 'What wind phenomenon powers their flight? (TWO WORDS)', answer: 'wind shear', acceptedAnswers: ['wind shear'], explanation: 'Harvest energy from wind shear.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'l9_6', number: 6, type: 'completion', prompt: 'Body part that locks wings open: shoulder ____', answer: 'tendon', acceptedAnswers: ['tendon'], explanation: 'Shoulder tendon lock.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_10_language_clinic',
    title: 'Set 10 · Language Exchange Club & Whistle Languages',
    topic: 'Community Club & Endangered Communication',
    parts: [
      {
        partNumber: 2,
        title: 'Part 2 · Polytechnic Language Cafe',
        context: 'A coordinator explains how weekly language tables operate.',
        speakers: [{ name: 'Elena', gender: 'female', accent: 'en-GB' }],
        script: [
          { speaker: 'Elena', text: 'Welcome to Lingua Cafe! Tables run every Wednesday from 6 p.m. in the Mezzanine Lounge, not the main cafeteria.' },
          { speaker: 'Elena', text: 'Each session splits into twenty-five minutes in English followed by twenty-five minutes in your partner’s language, so both speakers practice equally.' },
        ],
        questions: [
          { id: 'l10_1', number: 1, type: 'completion', prompt: 'Room where sessions take place: ____ Lounge', answer: 'Mezzanine', acceptedAnswers: ['mezzanine'], explanation: 'Held in Mezzanine Lounge.', evidenceRef: 'Part 2 · Line 1' },
          { id: 'l10_2', number: 2, type: 'completion', prompt: 'Minutes allocated to each language: ____', answer: '25', acceptedAnswers: ['25', 'twenty-five'], explanation: 'Twenty-five minutes each.', evidenceRef: 'Part 2 · Line 2' },
          { id: 'l10_3', number: 3, type: 'completion', prompt: 'Day of weekly sessions: ____', answer: 'Wednesday', acceptedAnswers: ['wednesday'], explanation: 'Every Wednesday.', evidenceRef: 'Part 2 · Line 1' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Silbo Gomero Whistled Speech',
        context: 'A linguistics lecture on whistled communication.',
        speakers: [{ name: 'Dr. Vega', gender: 'female', accent: 'en-US' }],
        script: [
          { speaker: 'Dr. Vega', text: 'On the Canary Island of La Gomera, residents developed Silbo Gomero—a whistled version of Spanish able to carry messages up to five kilometres across deep ravines.' },
          { speaker: 'Dr. Vega', text: 'Brain imaging reveals that fluent whistlers process those tones inside the left-hemisphere speech cortex rather than musical pitch centres.' },
        ],
        questions: [
          { id: 'l10_4', number: 4, type: 'completion', prompt: 'Maximum distance Silbo whistles carry: ____ km', answer: '5', acceptedAnswers: ['5', 'five'], explanation: 'Up to five kilometres.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l10_5', number: 5, type: 'completion', prompt: 'Geographic feature bridged by whistling: deep ____', answer: 'ravines', acceptedAnswers: ['ravines'], explanation: 'Across deep ravines.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l10_6', number: 6, type: 'completion', prompt: 'Brain side processing the whistled tones: ____ hemisphere', answer: 'left', acceptedAnswers: ['left'], explanation: 'Left-hemisphere speech cortex.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_11_farming_sensors',
    title: 'Set 11 · Seed Library & Precision Drip Irrigation',
    topic: 'Community Gardening & Agronomy',
    parts: [
      {
        partNumber: 1,
        title: 'Part 1 · Joining the Seed Library',
        context: 'A gardener registers at a municipal library seed counter.',
        speakers: [
          { name: 'Grace', gender: 'female', accent: 'en-GB' },
          { name: 'Paul', gender: 'male', accent: 'en-GB' },
        ],
        script: [
          { speaker: 'Paul', text: 'Members can borrow up to five seed packets each spring—sorry, four packets this season due to high demand for heirloom tomatoes.' },
          { speaker: 'Grace', text: 'And what should I write on the return envelope in autumn?' },
          { speaker: 'Paul', text: 'Label the variety name and harvest month, then drop it in the wooden return crate beside the photocopier.' },
        ],
        questions: [
          { id: 'l11_1', number: 1, type: 'completion', prompt: 'Current limit of seed packets per member: ____', answer: '4', acceptedAnswers: ['4', 'four'], explanation: 'Paul corrects five to four packets.', evidenceRef: 'Part 1 · Line 1' },
          { id: 'l11_2', number: 2, type: 'completion', prompt: 'Details needed on return label: variety and harvest ____', answer: 'month', acceptedAnswers: ['month'], explanation: 'Variety name and harvest month.', evidenceRef: 'Part 1 · Line 3' },
          { id: 'l11_3', number: 3, type: 'completion', prompt: 'Wooden crate sits next to the ____', answer: 'photocopier', acceptedAnswers: ['photocopier'], explanation: 'Beside the photocopier.', evidenceRef: 'Part 1 · Line 3' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Soil Moisture Telemetry in Orchards',
        context: 'An agronomy lecture on water conservation.',
        speakers: [{ name: 'Prof. Chen', gender: 'male', accent: 'en-US' }],
        script: [
          { speaker: 'Prof. Chen', text: 'Traditional flood irrigation loses nearly forty percent of water to surface evaporation and runoff below root zones.' },
          { speaker: 'Prof. Chen', text: 'Buried capacitance sensors measure dielectric permittivity every fifteen minutes, triggering subsurface drip emitters only when root tension reaches a threshold.' },
        ],
        questions: [
          { id: 'l11_4', number: 4, type: 'completion', prompt: 'Water lost in flood irrigation: nearly ____%', answer: '40', acceptedAnswers: ['40', 'forty'], explanation: 'Nearly forty percent.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l11_5', number: 5, type: 'completion', prompt: 'Sensor reading interval: every ____ minutes', answer: '15', acceptedAnswers: ['15', 'fifteen'], explanation: 'Every fifteen minutes.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'l11_6', number: 6, type: 'completion', prompt: 'Delivery hardware used: ____ emitters', answer: 'drip', acceptedAnswers: ['drip'], explanation: 'Subsurface drip emitters.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_12_archaeology_shipwreck',
    title: 'Set 12 · Film Club Screening & Underwater Archaeology',
    topic: 'Campus Cinema & Roman Shipwrecks',
    parts: [
      {
        partNumber: 3,
        title: 'Part 3 · Documentary Screening Logistics',
        context: 'Two students plan a campus film night.',
        speakers: [
          { name: 'Zoe', gender: 'female', accent: 'en-AU' },
          { name: 'Tariq', gender: 'male', accent: 'en-GB' },
        ],
        script: [
          { speaker: 'Zoe', text: 'We booked Theatre B for Friday, yet the projector bulb needs calibration so let’s reserve Room 204 as backup.' },
          { speaker: 'Tariq', text: 'Also, we must upload the English subtitles file forty-eight hours early and collect £4 at the door using contactless readers rather than cash.' },
        ],
        questions: [
          { id: 'l12_1', number: 1, type: 'completion', prompt: 'Backup screening room reserved: Room ____', answer: '204', acceptedAnswers: ['204'], explanation: 'Reserve Room 204 as backup.', evidenceRef: 'Part 3 · Line 1' },
          { id: 'l12_2', number: 2, type: 'completion', prompt: 'Hours ahead subtitles file must be uploaded: ____', answer: '48', acceptedAnswers: ['48'], explanation: 'Forty-eight hours early.', evidenceRef: 'Part 3 · Line 2' },
          { id: 'l12_3', number: 3, type: 'completion', prompt: 'Door ticket price: £____', answer: '4', acceptedAnswers: ['4'], explanation: 'Collect £4 at the door.', evidenceRef: 'Part 3 · Line 2' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Preserving Timber from Ancient Shipwrecks',
        context: 'A conservation lecture on waterlogged oak hulls.',
        speakers: [{ name: 'Dr. Lindholm', gender: 'female', accent: 'en-GB' }],
        script: [
          { speaker: 'Dr. Lindholm', text: 'When waterlogged ancient oak dries in open air, collapsing cell walls shrink the timber irreversibly into brittle dust.' },
          { speaker: 'Dr. Malik', text: 'Wait—excuse me, let me clarify: conservators spray hulls for years with polyethylene glycol, a synthetic wax that replaces water inside microscopic wood pores before controlled freeze-drying.' },
        ],
        questions: [
          { id: 'l12_4', number: 4, type: 'completion', prompt: 'Ancient shipwreck wood discussed: ____', answer: 'oak', acceptedAnswers: ['oak'], explanation: 'Waterlogged ancient oak.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l12_5', number: 5, type: 'completion', prompt: 'Wax chemical sprayed onto wood: polyethylene ____', answer: 'glycol', acceptedAnswers: ['glycol'], explanation: 'Polyethylene glycol.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'l12_6', number: 6, type: 'completion', prompt: 'Final drying stage: ____-drying', answer: 'freeze', acceptedAnswers: ['freeze'], explanation: 'Controlled freeze-drying.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_13_podcast_studio',
    title: 'Set 13 · Campus Radio Induction & Solar Sails',
    topic: 'Audio Production & Spacecraft Propulsion',
    parts: [
      {
        partNumber: 1,
        title: 'Part 1 · Podcast Studio Booking',
        context: 'A student books a campus recording booth.',
        speakers: [
          { name: 'Alex', gender: 'male', accent: 'en-US' },
          { name: 'Priya', gender: 'female', accent: 'en-GB' },
        ],
        script: [
          { speaker: 'Alex', text: 'Media Hub Studio, Alex here.' },
          { speaker: 'Priya', text: 'I need Booth 2 for an interview next Monday. Do I need an engineer present?' },
          { speaker: 'Alex', text: 'Booth 2 is self-operated once you pass the ten-minute mixer check. Just save your audio onto an SD card—do not rely on the booth desktop—and mute mobile phones outside.' },
        ],
        questions: [
          { id: 'l13_1', number: 1, type: 'completion', prompt: 'Duration of mandatory mixer check: ____ minutes', answer: '10', acceptedAnswers: ['10', 'ten'], explanation: 'Ten-minute mixer check.', evidenceRef: 'Part 1 · Line 3' },
          { id: 'l13_2', number: 2, type: 'completion', prompt: 'Storage device needed to save files: ____ card', answer: 'SD', acceptedAnswers: ['sd'], explanation: 'Save onto an SD card.', evidenceRef: 'Part 1 · Line 3' },
          { id: 'l13_3', number: 3, type: 'completion', prompt: 'Day requested for recording: ____', answer: 'Monday', acceptedAnswers: ['monday'], explanation: 'Next Monday.', evidenceRef: 'Part 1 · Line 2' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Photon Propulsion & Solar Sails',
        context: 'An astrophysics lecture on propellant-free space travel.',
        speakers: [{ name: 'Prof. Sato', gender: 'male', accent: 'en-US' }],
        script: [
          { speaker: 'Prof. Sato', text: 'Although photons lack rest mass, they carry momentum. Reflecting sunlight off an ultra-thin aluminised polyimide membrane produces gentle yet continuous acceleration.' },
          { speaker: 'Prof. Sato', text: 'In 2010, Japan’s IKAROS mission deployed a square sail fourteen metres across, proving photon pressure can steer spacecraft toward Venus without burning chemical fuel.' },
        ],
        questions: [
          { id: 'l13_4', number: 4, type: 'completion', prompt: 'Year IKAROS solar sail launched: ____', answer: '2010', acceptedAnswers: ['2010'], explanation: 'Deployed in 2010.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'l13_5', number: 5, type: 'completion', prompt: 'Width of the square sail: ____ metres', answer: '14', acceptedAnswers: ['14', 'fourteen'], explanation: 'Fourteen metres across.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'l13_6', number: 6, type: 'completion', prompt: 'Planet IKAROS steered toward: ____', answer: 'Venus', acceptedAnswers: ['venus'], explanation: 'Steer spacecraft toward Venus.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_14_sleep_chronotypes',
    title: 'Set 14 · Night Bus Timetable & Chronobiology',
    topic: 'Transit Schedule & Circadian Rhythm',
    parts: [
      {
        partNumber: 2,
        title: 'Part 2 · Night Shuttle Service Update',
        context: 'A station announcer explains weekend night bus changes.',
        speakers: [{ name: 'Announcer', gender: 'female', accent: 'en-GB' }],
        script: [
          { speaker: 'Announcer', text: 'From this Saturday, Night Shuttle N4 operates every thirty minutes between Central Pier and Hilltop Hospital—previously it ran hourly.' },
          { speaker: 'Announcer', text: 'Passengers must tap on at the front door; paper day-tickets expire at midnight, so night fares require a contactless card or mobile pass.' },
        ],
        questions: [
          { id: 'l14_1', number: 1, type: 'completion', prompt: 'New frequency of Route N4: every ____ minutes', answer: '30', acceptedAnswers: ['30', 'thirty'], explanation: 'Operates every thirty minutes.', evidenceRef: 'Part 2 · Line 1' },
          { id: 'l14_2', number: 2, type: 'completion', prompt: 'Time paper day-tickets expire: ____', answer: 'midnight', acceptedAnswers: ['midnight', '12am'], explanation: 'Paper day-tickets expire at midnight.', evidenceRef: 'Part 2 · Line 2' },
          { id: 'l14_3', number: 3, type: 'completion', prompt: 'Destination beyond Central Pier: Hilltop ____', answer: 'Hospital', acceptedAnswers: ['hospital'], explanation: 'Hilltop Hospital.', evidenceRef: 'Part 2 · Line 1' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Teenage Circadian Phase Delay',
        context: 'A sleep medicine seminar.',
        speakers: [{ name: 'Dr. Okafor', gender: 'female', accent: 'en-GB' }],
        script: [
          { speaker: 'Dr. Okafor', text: 'During adolescence, melatonin secretion shifts roughly two hours later than in adults, making 7 a.m. school bells fall inside biological midnight.' },
          { speaker: 'Dr. Okafor', text: 'Districts that delayed high-school start times by fifty minutes recorded a thirty-four-minute gain in nightly sleep and fewer morning car crashes.' },
        ],
        questions: [
          { id: 'l14_4', number: 4, type: 'completion', prompt: 'Hormone delayed during adolescence: ____', answer: 'melatonin', acceptedAnswers: ['melatonin'], explanation: 'Melatonin secretion shifts.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l14_5', number: 5, type: 'completion', prompt: 'Hours melatonin shifts later: ____', answer: '2', acceptedAnswers: ['2', 'two'], explanation: 'Roughly two hours later.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l14_6', number: 6, type: 'completion', prompt: 'Extra nightly sleep gained after delay: ____ minutes', answer: '34', acceptedAnswers: ['34', 'thirty-four'], explanation: 'Thirty-four-minute gain.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_15_violin_acoustics',
    title: 'Set 15 · Bookshop Event & Tree-Ring Acoustics',
    topic: 'Author Talk & Dendrochronology',
    parts: [
      {
        partNumber: 1,
        title: 'Part 1 · Independent Bookshop Event Booking',
        context: 'A customer reserves seats for an author Q&A.',
        speakers: [
          { name: 'Helen', gender: 'female', accent: 'en-GB' },
          { name: 'Samir', gender: 'male', accent: 'en-GB' },
        ],
        script: [
          { speaker: 'Samir', text: 'Harbour Books, Samir speaking.' },
          { speaker: 'Helen', text: 'Could I book two seats for Friday’s travel-writing talk?' },
          { speaker: 'Samir', text: 'Tickets are £8 alone or £18 bundled with a signed paperback. Doors open at 6:30 p.m. on the upper mezzanine; ring the side bell if the street door is latched.' },
        ],
        questions: [
          { id: 'l15_1', number: 1, type: 'completion', prompt: 'Ticket price with signed paperback: £____', answer: '18', acceptedAnswers: ['18'], explanation: '£8 is ticket only; bundled is £18.', evidenceRef: 'Part 1 · Line 3' },
          { id: 'l15_2', number: 2, type: 'completion', prompt: 'Time doors open: ____ p.m.', answer: '6:30', acceptedAnswers: ['6.30', '6:30'], explanation: 'Open at 6:30 p.m.', evidenceRef: 'Part 1 · Line 3' },
          { id: 'l15_3', number: 3, type: 'completion', prompt: 'Location inside shop: upper ____', answer: 'mezzanine', acceptedAnswers: ['mezzanine'], explanation: 'On the upper mezzanine.', evidenceRef: 'Part 1 · Line 3' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Little Ice Age Spruce & Violin Tone',
        context: 'A musicology lecture on Stradivari wood density.',
        speakers: [{ name: 'Prof. Weber', gender: 'male', accent: 'en-US' }],
        script: [
          { speaker: 'Prof. Weber', text: 'Alpine spruce harvested during the Little Ice Age—roughly 1645 to 1715—grew unusually slowly in cooler summers, producing tightly spaced annual rings.' },
          { speaker: 'Prof. Weber', text: 'CT scans indicate this uniform density helps sound waves travel evenly across the violin soundboard, though blind tests show modern concert violins match Stradivari projection.' },
        ],
        questions: [
          { id: 'l15_4', number: 4, type: 'completion', prompt: 'Tree species used for violin soundboards: Alpine ____', answer: 'spruce', acceptedAnswers: ['spruce'], explanation: 'Alpine spruce harvested.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l15_5', number: 5, type: 'completion', prompt: 'Imaging tool used to inspect ring density: ____ scans', answer: 'CT', acceptedAnswers: ['ct'], explanation: 'CT scans indicate uniform density.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'l15_6', number: 6, type: 'mcq', prompt: 'What do blind listening tests show?', options: ['A. Old violins are always louder', 'B. Modern violins equal Stradivari projection', 'C. Cold summers ruined wood tone'], answer: 'B', explanation: 'Modern concert violins match Stradivari projection.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_16_climbing_gym',
    title: 'Set 16 · Climbing Wall Pass & Geothermal Houses',
    topic: 'Sports Centre & Renewable Heating',
    parts: [
      {
        partNumber: 1,
        title: 'Part 1 · Bouldering Gym Induction',
        context: 'A newcomer registers for a climbing pass.',
        speakers: [
          { name: 'Dan', gender: 'male', accent: 'en-AU' },
          { name: 'Mei', gender: 'female', accent: 'en-AU' },
        ],
        script: [
          { speaker: 'Dan', text: 'Peak Bouldering, Dan speaking. First-time visitors pay £14 including shoe rental—we skip chalk bags unless you buy liquid chalk at reception.' },
          { speaker: 'Mei', text: 'Do I need a harness?' },
          { speaker: 'Dan', text: 'Not for bouldering walls under four metres; thick foam mats cover the floor. Please watch the five-minute safety video on arrival.' },
        ],
        questions: [
          { id: 'l16_1', number: 1, type: 'completion', prompt: 'First-visit entry with shoes: £____', answer: '14', acceptedAnswers: ['14'], explanation: 'Pay £14 including shoe rental.', evidenceRef: 'Part 1 · Line 1' },
          { id: 'l16_2', number: 2, type: 'completion', prompt: 'Type of chalk permitted: ____ chalk', answer: 'liquid', acceptedAnswers: ['liquid'], explanation: 'Liquid chalk at reception.', evidenceRef: 'Part 1 · Line 1' },
          { id: 'l16_3', number: 3, type: 'completion', prompt: 'Duration of safety video: ____ minutes', answer: '5', acceptedAnswers: ['5', 'five'], explanation: 'Five-minute safety video.', evidenceRef: 'Part 1 · Line 3' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Flooded Mine Geothermal Heating',
        context: 'An energy lecture on repurposing old coal mines.',
        speakers: [{ name: 'Dr. Evans', gender: 'female', accent: 'en-GB' }],
        script: [
          { speaker: 'Dr. Evans', text: 'Abandoned coal shafts naturally fill with groundwater warmed to 15 to 20 degrees Celsius by surrounding rock.' },
          { speaker: 'Dr. Evans', text: 'Heat pumps extract thermal energy from this water to warm thousands of nearby apartments, cutting heating emissions by roughly seventy percent compared with gas boilers.' },
        ],
        questions: [
          { id: 'l16_4', number: 4, type: 'completion', prompt: 'Max mine water temperature: ____ degrees Celsius', answer: '20', acceptedAnswers: ['20'], explanation: 'Warmed to 15 to 20 degrees.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l16_5', number: 5, type: 'short_answer', prompt: 'What device extracts heat from mine water? (TWO WORDS)', answer: 'heat pumps', acceptedAnswers: ['heat pumps', 'heat pump'], explanation: 'Heat pumps extract thermal energy.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'l16_6', number: 6, type: 'completion', prompt: 'Emission cut compared to gas boilers: ____%', answer: '70', acceptedAnswers: ['70', 'seventy'], explanation: 'Roughly seventy percent.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_17_cooking_class',
    title: 'Set 17 · Sourdough Workshop & Ancient Bread',
    topic: 'Culinary Course & Food Archaeology',
    parts: [
      {
        partNumber: 2,
        title: 'Part 2 · Saturday Sourdough Class Brief',
        context: 'A baker outlines workshop supplies.',
        speakers: [{ name: 'Marco', gender: 'male', accent: 'en-GB' }],
        script: [
          { speaker: 'Marco', text: 'Bring a two-litre mixing bowl with a lid so you can carry your fermented dough home; flour and starter jars are provided.' },
          { speaker: 'Marco', text: 'We bake the test loaves at 230 degrees inside cast-iron Dutch ovens for twenty minutes covered, then fifteen minutes uncovered.' },
        ],
        questions: [
          { id: 'l17_1', number: 1, type: 'completion', prompt: 'Container size participants must bring: ____ litres', answer: '2', acceptedAnswers: ['2', 'two'], explanation: 'Bring a two-litre mixing bowl.', evidenceRef: 'Part 2 · Line 1' },
          { id: 'l17_2', number: 2, type: 'completion', prompt: 'Oven baking temperature: ____ degrees', answer: '230', acceptedAnswers: ['230'], explanation: 'Bake at 230 degrees.', evidenceRef: 'Part 2 · Line 2' },
          { id: 'l17_3', number: 3, type: 'completion', prompt: 'Uncovered baking time: ____ minutes', answer: '15', acceptedAnswers: ['15', 'fifteen'], explanation: '20 covered, 15 uncovered.', evidenceRef: 'Part 2 · Line 2' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Charred Bread Before Agriculture',
        context: 'An archaeology talk on Jordan desert excavations.',
        speakers: [{ name: 'Dr. Haddad', gender: 'female', accent: 'en-GB' }],
        script: [
          { speaker: 'Dr. Haddad', text: 'Microscopic charred crumbs found at Shubayqa 1 in northeastern Jordan date back 14,400 years—four millennia before domesticated farming began.' },
          { speaker: 'Dr. Haddad', text: 'Hunter-gatherers ground wild einkorn wheat and club-rush tubers into fine flour and baked flatbreads on basalt hearth stones.' },
        ],
        questions: [
          { id: 'l17_4', number: 4, type: 'completion', prompt: 'Age of charred bread crumbs: ____ years', answer: '14,400', acceptedAnswers: ['14400', '14,400'], explanation: 'Date back 14,400 years.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l17_5', number: 5, type: 'completion', prompt: 'Country where excavation took place: ____', answer: 'Jordan', acceptedAnswers: ['jordan'], explanation: 'Northeastern Jordan.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l17_6', number: 6, type: 'completion', prompt: 'Stone surface used for baking flatbread: ____', answer: 'basalt', acceptedAnswers: ['basalt'], explanation: 'Baked on basalt hearth stones.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_18_climate_survey',
    title: 'Set 18 · Fieldwork Packing List & Glacier Dust',
    topic: 'University Field Trip & Cryosphere Science',
    parts: [
      {
        partNumber: 3,
        title: 'Part 3 · Alpine Fieldwork Preparation',
        context: 'Two geology students check equipment before departure.',
        speakers: [
          { name: 'Sam', gender: 'male', accent: 'en-GB' },
          { name: 'Eva', gender: 'female', accent: 'en-GB' },
        ],
        script: [
          { speaker: 'Sam', text: 'Our coach departs Campus Gate 3 at 6:15 a.m. sharp—pack UV sunglasses because snow glare causes headaches above 2,200 metres.' },
          { speaker: 'Eva', text: 'I downloaded offline topographic maps onto my phone and packed spare batteries in an inner pocket so cold air does not drain them.' },
        ],
        questions: [
          { id: 'l18_1', number: 1, type: 'completion', prompt: 'Coach departure gate: Gate ____', answer: '3', acceptedAnswers: ['3', 'three'], explanation: 'Departs Campus Gate 3.', evidenceRef: 'Part 3 · Line 1' },
          { id: 'l18_2', number: 2, type: 'completion', prompt: 'Altitude where glare increases: ____ metres', answer: '2,200', acceptedAnswers: ['2200', '2,200'], explanation: 'Above 2,200 metres.', evidenceRef: 'Part 3 · Line 1' },
          { id: 'l18_3', number: 3, type: 'completion', prompt: 'Reason batteries go inside inner pocket: ____ air', answer: 'cold', acceptedAnswers: ['cold'], explanation: 'So cold air does not drain them.', evidenceRef: 'Part 3 · Line 2' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Saharan Dust on Alpine Glaciers',
        context: 'A climate lecture on surface darkening.',
        speakers: [{ name: 'Prof. Blanc', gender: 'male', accent: 'en-GB' }],
        script: [
          { speaker: 'Prof. Blanc', text: 'Clean fresh snow reflects eighty-five percent of sunlight, whereas windblown Saharan iron-oxide dust drops albedo to fifty percent and accelerates spring snowmelt.' },
          { speaker: 'Prof. Blanc', text: 'Ice cores from Mont Blanc preserve dust layers dating back centuries, helping climatologists reconstruct shifts in North African wind patterns.' },
        ],
        questions: [
          { id: 'l18_4', number: 4, type: 'completion', prompt: 'Sunlight reflected by clean fresh snow: ____%', answer: '85', acceptedAnswers: ['85', 'eighty-five'], explanation: 'Reflects eighty-five percent.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l18_5', number: 5, type: 'completion', prompt: 'Albedo after Saharan dust settles: ____%', answer: '50', acceptedAnswers: ['50', 'fifty'], explanation: 'Drops albedo to fifty percent.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l18_6', number: 6, type: 'completion', prompt: 'Samples extracted from Mont Blanc: ____ cores', answer: 'ice', acceptedAnswers: ['ice'], explanation: 'Ice cores from Mont Blanc.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_19_music_library',
    title: 'Set 19 · Jazz Archive Membership & Whale Song',
    topic: 'Sound Library & Bioacoustics',
    parts: [
      {
        partNumber: 1,
        title: 'Part 1 · Sound Archive Listening Room',
        context: 'A researcher books a vinyl listening booth.',
        speakers: [
          { name: 'Arthur', gender: 'male', accent: 'en-GB' },
          { name: 'Chloe', gender: 'female', accent: 'en-US' },
        ],
        script: [
          { speaker: 'Arthur', text: 'National Sound Archive. Rare 78-rpm shellac records cannot be handled directly—technicians stream high-resolution transfers to Desk 7 inside ninety minutes.' },
          { speaker: 'Chloe', text: 'Can I bring a notebook?' },
          { speaker: 'Arthur', text: 'Yes, pencils and laptops are allowed; bottled drinks must stay in reception lockers outside.' },
        ],
        questions: [
          { id: 'l19_1', number: 1, type: 'completion', prompt: 'Material of rare 78-rpm discs: ____', answer: 'shellac', acceptedAnswers: ['shellac'], explanation: '78-rpm shellac records.', evidenceRef: 'Part 1 · Line 1' },
          { id: 'l19_2', number: 2, type: 'completion', prompt: 'Desk number receiving digital streams: Desk ____', answer: '7', acceptedAnswers: ['7', 'seven'], explanation: 'Stream transfers to Desk 7.', evidenceRef: 'Part 1 · Line 1' },
          { id: 'l19_3', number: 3, type: 'completion', prompt: 'Wait time for transfer: ____ minutes', answer: '90', acceptedAnswers: ['90', 'ninety'], explanation: 'Inside ninety minutes.', evidenceRef: 'Part 1 · Line 1' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Cultural Transmission in Humpback Whales',
        context: 'A marine bioacoustics lecture.',
        speakers: [{ name: 'Dr. Kaur', gender: 'female', accent: 'en-GB' }],
        script: [
          { speaker: 'Dr. Kaur', text: 'Across the South Pacific, male humpback whales learn elaborate songs that evolve and spread eastward from Australia toward French Polynesia over two-year cycles.' },
          { speaker: 'Dr. Kaur', text: 'Occasionally a complete song revolution replaces the local melody within a single winter season, demonstrating rapid vocal social learning in non-human mammals.' },
        ],
        questions: [
          { id: 'l19_4', number: 4, type: 'completion', prompt: 'Direction whale songs spread in South Pacific: ____', answer: 'eastward', acceptedAnswers: ['eastward', 'east'], explanation: 'Spread eastward from Australia.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l19_5', number: 5, type: 'completion', prompt: 'Whale gender performing complex songs: ____', answer: 'male', acceptedAnswers: ['male'], explanation: 'Male humpback whales.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l19_6', number: 6, type: 'completion', prompt: 'Season when rapid song revolutions occur: ____', answer: 'winter', acceptedAnswers: ['winter'], explanation: 'Within a single winter season.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'lst_20_astronomy_observatory',
    title: 'Set 20 · Planetarium Night & Exoplanet Atmospheres',
    topic: 'Public Observatory & Space Spectroscopy',
    parts: [
      {
        partNumber: 2,
        title: 'Part 2 · Observatory Dome Tour',
        context: 'An astronomer welcomes evening visitors.',
        speakers: [{ name: 'Nadia', gender: 'female', accent: 'en-GB' }],
        script: [
          { speaker: 'Nadia', text: 'Welcome to Ridgeway Observatory. Tonight the dome shutter stays closed until 8:45 p.m. while mirror fans equalise internal and outdoor air temperature.' },
          { speaker: 'Nadia', text: 'Please switch phone screens to red-light mode—bright white displays reset human dark adaptation, which takes twenty minutes to recover.' },
        ],
        questions: [
          { id: 'l20_1', number: 1, type: 'completion', prompt: 'Time dome shutter opens tonight: ____ p.m.', answer: '8:45', acceptedAnswers: ['8.45', '8:45'], explanation: 'Closed until 8:45 p.m.', evidenceRef: 'Part 2 · Line 1' },
          { id: 'l20_2', number: 2, type: 'completion', prompt: 'Phone screen colour requested: ____', answer: 'red', acceptedAnswers: ['red', 'red-light'], explanation: 'Switch screens to red-light mode.', evidenceRef: 'Part 2 · Line 2' },
          { id: 'l20_3', number: 3, type: 'completion', prompt: 'Minutes needed to recover dark vision: ____', answer: '20', acceptedAnswers: ['20', 'twenty'], explanation: 'Takes twenty minutes to recover.', evidenceRef: 'Part 2 · Line 2' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Reading Alien Skies by Transit Light',
        context: 'An astrophysics lecture on transmission spectroscopy.',
        speakers: [{ name: 'Prof. Grant', gender: 'male', accent: 'en-US' }],
        script: [
          { speaker: 'Prof. Grant', text: 'When a distant planet crosses in front of its host star—an event called a transit—a tiny fraction of starlight filters through the planet’s upper atmosphere.' },
          { speaker: 'Prof. Grant', text: 'By splitting that starlight into an infrared spectrum, space telescopes detect absorption fingerprints of water vapour, methane, and carbon dioxide.' },
        ],
        questions: [
          { id: 'l20_4', number: 4, type: 'completion', prompt: 'Event when planet passes in front of star: ____', answer: 'transit', acceptedAnswers: ['transit'], explanation: 'An event called a transit.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'l20_5', number: 5, type: 'completion', prompt: 'Wavelength band analysed by telescopes: ____', answer: 'infrared', acceptedAnswers: ['infrared'], explanation: 'Split into an infrared spectrum.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'l20_6', number: 6, type: 'completion', prompt: 'Gas detected alongside methane and CO2: water ____', answer: 'vapour', acceptedAnswers: ['vapour', 'vapor'], explanation: 'Water vapour, methane, and carbon dioxide.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
];

// 5 completely unseen Listening sets exclusive to Full Mock Bundles #16-#20
export const MOCK_EXCLUSIVE_LISTENING: ListeningTest[] = [
  {
    id: 'mock_exc_lst_1',
    title: 'Exclusive Mock A · Ferry Reservation & Desert Fog Harvesters',
    topic: 'Travel Booking & Water Engineering',
    parts: [
      {
        partNumber: 1,
        title: 'Part 1 · Island Ferry Car-Deck Booking',
        context: 'A driver books a vehicle crossing.',
        speakers: [
          { name: 'Callum', gender: 'male', accent: 'en-GB' },
          { name: 'Lara', gender: 'female', accent: 'en-AU' },
        ],
        script: [
          { speaker: 'Callum', text: 'Channel Ferries. Morning crossings cost £64 for a compact car; roof boxes over 2.1 metres add £15.' },
          { speaker: 'Lara', text: 'No roof box, just two passengers. Check-in closes thirty-five minutes prior at Pier 4, correct?' },
          { speaker: 'Callum', text: 'Forty-five minutes for vehicles, thirty-five is for foot passengers only.' },
        ],
        questions: [
          { id: 'ml1_1', number: 1, type: 'completion', prompt: 'Morning fare for compact car without roof box: £____', answer: '64', acceptedAnswers: ['64'], explanation: '£64 for compact car.', evidenceRef: 'Part 1 · Line 1' },
          { id: 'ml1_2', number: 2, type: 'completion', prompt: 'Vehicle check-in cutoff before sailing: ____ minutes', answer: '45', acceptedAnswers: ['45', 'forty-five'], explanation: '35 is foot passengers; vehicles need 45 minutes.', evidenceRef: 'Part 1 · Line 3' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Harvesting Coastal Desert Fog',
        context: 'A lecture on passive water nets in Chile.',
        speakers: [{ name: 'Dr. Silva', gender: 'female', accent: 'en-US' }],
        script: [
          { speaker: 'Dr. Silva', text: 'Along Chile’s Atacama coast, vertical polypropylene mesh nets capture microscopic fog droplets blown inland from the Pacific.' },
          { speaker: 'Dr. Silva', text: 'Each square metre of double-layer mesh yields three to five litres of drinking water daily without pumps or electricity.' },
        ],
        questions: [
          { id: 'ml1_3', number: 3, type: 'completion', prompt: 'Polymer material used in fog nets: ____', answer: 'polypropylene', acceptedAnswers: ['polypropylene'], explanation: 'Polypropylene mesh nets.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'ml1_4', number: 4, type: 'completion', prompt: 'Peak daily yield per square metre: ____ litres', answer: '5', acceptedAnswers: ['5', 'five'], explanation: 'Three to five litres daily.', evidenceRef: 'Part 4 · Line 2' },
        ],
      },
    ],
  },
  {
    id: 'mock_exc_lst_2',
    title: 'Exclusive Mock B · Coworking Trial & Origami Engineering',
    topic: 'Workspace Membership & Space Structures',
    parts: [
      {
        partNumber: 1,
        title: 'Part 1 · Shared Studio Membership',
        context: 'A designer asks about hot-desk passes.',
        speakers: [
          { name: 'Jade', gender: 'female', accent: 'en-GB' },
          { name: 'Omar', gender: 'male', accent: 'en-GB' },
        ],
        script: [
          { speaker: 'Omar', text: 'Our Flex Pass is £110 monthly, including four hours of meeting-booth credit and free espresso.' },
          { speaker: 'Jade', text: 'Is weekend access included?' },
          { speaker: 'Omar', text: 'Saturday until 6 p.m. with your app keycard; Sundays remain closed for cleaning.' },
        ],
        questions: [
          { id: 'ml2_1', number: 1, type: 'completion', prompt: 'Flex Pass monthly price: £____', answer: '110', acceptedAnswers: ['110'], explanation: '£110 monthly.', evidenceRef: 'Part 1 · Line 1' },
          { id: 'ml2_2', number: 2, type: 'completion', prompt: 'Included monthly meeting-booth credit: ____ hours', answer: '4', acceptedAnswers: ['4', 'four'], explanation: 'Four hours credit.', evidenceRef: 'Part 1 · Line 1' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Miura-Ori Folding in Aerospace',
        context: 'A mechanical engineering talk.',
        speakers: [{ name: 'Prof. Tanaka', gender: 'male', accent: 'en-US' }],
        script: [
          { speaker: 'Prof. Tanaka', text: 'Astrophysicist Koryo Miura invented a tessellated mountain-and-valley fold allowing a wide solar array to open in a single pull.' },
          { speaker: 'Prof. Tanaka', text: 'Beyond satellites, biomedical stents use similar rigid-origami geometry to expand smoothly inside narrowed arteries.' },
        ],
        questions: [
          { id: 'ml2_3', number: 3, type: 'completion', prompt: 'Medical devices applying origami geometry: ____', answer: 'stents', acceptedAnswers: ['stents'], explanation: 'Biomedical stents.', evidenceRef: 'Part 4 · Line 2' },
          { id: 'ml2_4', number: 4, type: 'completion', prompt: 'Space hardware folded with Miura-Ori: solar ____', answer: 'array', acceptedAnswers: ['array', 'arrays'], explanation: 'Wide solar array.', evidenceRef: 'Part 4 · Line 1' },
        ],
      },
    ],
  },
  {
    id: 'mock_exc_lst_3',
    title: 'Exclusive Mock C · Jazz Festival Tent & Mycelium Bricks',
    topic: 'Event Safety & Bio-Materials',
    parts: [
      {
        partNumber: 2,
        title: 'Part 2 · Outdoor Stage Steward Briefing',
        context: 'A manager briefs event stewards.',
        speakers: [{ name: 'Gavin', gender: 'male', accent: 'en-AU' }],
        script: [
          { speaker: 'Gavin', text: 'Keep emergency exit lane B clear at all times and direct lost-property inquiries to the green caravan behind Tent 3—not the ticket kiosk.' },
        ],
        questions: [
          { id: 'ml3_1', number: 1, type: 'completion', prompt: 'Colour of lost-property caravan: ____', answer: 'green', acceptedAnswers: ['green'], explanation: 'Green caravan behind Tent 3.', evidenceRef: 'Part 2 · Line 1' },
          { id: 'ml3_2', number: 2, type: 'completion', prompt: 'Emergency lane to keep unobstructed: Lane ____', answer: 'B', acceptedAnswers: ['b'], explanation: 'Emergency exit lane B.', evidenceRef: 'Part 2 · Line 1' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Growing Architectural Bricks from Fungi',
        context: 'A materials science lecture.',
        speakers: [{ name: 'Dr. Lind', gender: 'female', accent: 'en-GB' }],
        script: [
          { speaker: 'Dr. Lind', text: 'By mixing agricultural corn husks with fungal mycelium inside wooden moulds for five days, root-like threads bind waste into lightweight acoustic panels.' },
          { speaker: 'Dr. Lind', text: 'Kiln-baking at 80 degrees halts growth cleanly while using a fraction of the energy needed to fire clay bricks.' },
        ],
        questions: [
          { id: 'ml3_3', number: 3, type: 'completion', prompt: 'Crop waste mixed with mycelium: ____ husks', answer: 'corn', acceptedAnswers: ['corn'], explanation: 'Agricultural corn husks.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'ml3_4', number: 4, type: 'completion', prompt: 'Days moulds grow before baking: ____', answer: '5', acceptedAnswers: ['5', 'five'], explanation: 'Inside moulds for five days.', evidenceRef: 'Part 4 · Line 1' },
        ],
      },
    ],
  },
  {
    id: 'mock_exc_lst_4',
    title: 'Exclusive Mock D · Robotics Seminar & Tidal Turbines',
    topic: 'Engineering Feedback & Ocean Energy',
    parts: [
      {
        partNumber: 3,
        title: 'Part 3 · Autonomous Drone Prototype Review',
        context: 'Two engineering students inspect test data.',
        speakers: [
          { name: 'Leo', gender: 'male', accent: 'en-GB' },
          { name: 'Amina', gender: 'female', accent: 'en-GB' },
        ],
        script: [
          { speaker: 'Amina', text: 'Replacing aluminium arms with carbon-fibre tubes shaved 240 grams off the frame and boosted hover endurance to twenty-eight minutes.' },
          { speaker: 'Leo', text: 'Wait—did the lidar sensor glitch in mist?' },
          { speaker: 'Amina', text: 'Yes, so we are pairing it with ultrasonic rangefinders before Thursday’s flight trial.' },
        ],
        questions: [
          { id: 'ml4_1', number: 1, type: 'completion', prompt: 'Weight saved by carbon-fibre arms: ____ grams', answer: '240', acceptedAnswers: ['240'], explanation: 'Shaved 240 grams.', evidenceRef: 'Part 3 · Line 1' },
          { id: 'ml4_2', number: 2, type: 'completion', prompt: 'Hover flight time reached: ____ minutes', answer: '28', acceptedAnswers: ['28'], explanation: 'Twenty-eight minutes.', evidenceRef: 'Part 3 · Line 1' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Predictable Underwater Tidal Turbines',
        context: 'A renewable engineering lecture.',
        speakers: [{ name: 'Prof. Hughes', gender: 'male', accent: 'en-GB' }],
        script: [
          { speaker: 'Prof. Hughes', text: 'Unlike wind, ocean tides follow lunar cycles predictable decades ahead, and seawater is roughly 830 times denser than air, allowing compact rotor blades.' },
        ],
        questions: [
          { id: 'ml4_3', number: 3, type: 'completion', prompt: 'Celestial cycles governing tides: ____ cycles', answer: 'lunar', acceptedAnswers: ['lunar'], explanation: 'Follow lunar cycles.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'ml4_4', number: 4, type: 'completion', prompt: 'Times seawater is denser than air: ____', answer: '830', acceptedAnswers: ['830'], explanation: 'Roughly 830 times denser.', evidenceRef: 'Part 4 · Line 1' },
        ],
      },
    ],
  },
  {
    id: 'mock_exc_lst_5',
    title: 'Exclusive Mock E · Herbarium Volunteer & Urban Bats',
    topic: 'Botanical Archive & Nocturnal Ecology',
    parts: [
      {
        partNumber: 1,
        title: 'Part 1 · Herbarium Digitisation Volunteer',
        context: 'A retiree applies to scan pressed plant sheets.',
        speakers: [
          { name: 'Clara', gender: 'female', accent: 'en-GB' },
          { name: 'Arthur', gender: 'male', accent: 'en-GB' },
        ],
        script: [
          { speaker: 'Clara', text: 'Volunteers photograph nineteenth-century pressed ferns on flatbed scanners; morning shifts run from 9:15 to 12:45 in Building C.' },
          { speaker: 'Arthur', text: 'Do I transcribe handwritten labels too?' },
          { speaker: 'Clara', text: 'Only date and collector initials—our curator checks Latin taxonomy later.' },
        ],
        questions: [
          { id: 'ml5_1', number: 1, type: 'completion', prompt: 'Building hosting the scanners: Building ____', answer: 'C', acceptedAnswers: ['c'], explanation: 'In Building C.', evidenceRef: 'Part 1 · Line 1' },
          { id: 'ml5_2', number: 2, type: 'completion', prompt: 'Fields transcribed by volunteers: date and collector ____', answer: 'initials', acceptedAnswers: ['initials'], explanation: 'Only date and collector initials.', evidenceRef: 'Part 1 · Line 3' },
        ],
      },
      {
        partNumber: 4,
        title: 'Part 4 · Streetlights & Urban Bat Foraging',
        context: 'An ecology talk on night lighting.',
        speakers: [{ name: 'Dr. Novak', gender: 'female', accent: 'en-US' }],
        script: [
          { speaker: 'Dr. Novak', text: 'Slow-flying woodland bats avoid bright white LED streetlights, whereas switching park lamps to warm amber wavelengths restores insect-hunting corridors along canal banks.' },
        ],
        questions: [
          { id: 'ml5_3', number: 3, type: 'completion', prompt: 'LED colour that restores bat corridors: warm ____', answer: 'amber', acceptedAnswers: ['amber'], explanation: 'Warm amber wavelengths.', evidenceRef: 'Part 4 · Line 1' },
          { id: 'ml5_4', number: 4, type: 'completion', prompt: 'Waterway habitat restored: ____ banks', answer: 'canal', acceptedAnswers: ['canal'], explanation: 'Along canal banks.', evidenceRef: 'Part 4 · Line 1' },
        ],
      },
    ],
  },
];
