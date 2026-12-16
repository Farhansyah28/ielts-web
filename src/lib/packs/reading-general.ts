import { ReadingTest } from '../types';

export const GENERAL_READING_SETS: ReadingTest[] = [
  {
    id: 'starter_reading_general',
    title: 'Set 1 · National Library Visitor Guide',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Visiting the National Library',
        subtitle: 'Membership rules and reading room guide',
        paragraphs: [
          { label: 'A', text: 'Anyone aged 16 or over with a permanent residential address may register free of charge for a reader card.' },
          { label: 'B', text: 'Bring two IDs on your first visit: one official photo ID and one recent utility bill or bank statement showing your address. Digital screenshots of bills are not accepted.' },
          { label: 'C', text: 'Bags larger than an A4 notebook, umbrellas, and coats go into complimentary lockers on Level 1. Only pencils, laptops without sleeves, and clear screw-top water bottles are allowed at desks.' },
          { label: 'D', text: 'Special Collections maps and manuscripts cannot be borrowed home and must be requested online 48 hours ahead.' },
        ],
        questions: [
          { id: 'rg1_1', number: 1, type: 'tfng', prompt: 'Registration requires a small annual fee.', answer: 'FALSE', explanation: 'Free of charge.', evidenceRef: 'Paragraph A' },
          { id: 'rg1_2', number: 2, type: 'tfng', prompt: 'Phone screenshots of bank statements count as address proof.', answer: 'FALSE', explanation: 'Screenshots are not accepted.', evidenceRef: 'Paragraph B' },
          { id: 'rg1_3', number: 3, type: 'completion', prompt: 'Free lockers are located on ____.', answer: 'Level 1', acceptedAnswers: ['level 1'], explanation: 'Lockers on Level 1.', evidenceRef: 'Paragraph C' },
          { id: 'rg1_4', number: 4, type: 'completion', prompt: 'Advance online notice for rare maps: ____ hours', answer: '48', acceptedAnswers: ['48'], explanation: 'At least 48 hours ahead.', evidenceRef: 'Paragraph D' },
          { id: 'rg1_5', number: 5, type: 'mcq', prompt: 'Which item IS permitted at reading desks?', options: ['A. Padded laptop sleeve', 'B. Clear screw-top water bottle', 'C. Folding umbrella'], answer: 'B', explanation: 'Clear screw-top water bottles are allowed.', evidenceRef: 'Paragraph C' },
        ],
      },
    ],
  },
  {
    id: 'starter_reading_gen_transport',
    title: 'Set 2 · Transit Pass & Cycle-to-Work Policy',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'City Transit Card & Workplace Cycle Scheme',
        subtitle: 'Commuter passes and employer benefits',
        paragraphs: [
          { label: 'A', text: 'The Ridacard covers unlimited buses and trams excluding Airport Express unless you add Airport Zone. Direct-debit passes need 10 working days’ notice to cancel.' },
          { label: 'B', text: 'Students aged 18–25 receive a 25% discount using a stamped enrolment letter; expired paper cards are refused.' },
          { label: 'C', text: 'Tech Park staff past three-month probation may order a bike and helmet worth up to £1,500 via twelve tax-free salary deductions.' },
          { label: 'D', text: 'Electric bikes qualify if motor assist cuts out above 25 km/h. Drying lockers sit beside Gate B via staff key fob.' },
        ],
        questions: [
          { id: 'rg2_1', number: 1, type: 'tfng', prompt: 'Standard Ridacard covers Airport Express buses.', answer: 'FALSE', explanation: 'Excludes Airport Express.', evidenceRef: 'Paragraph A' },
          { id: 'rg2_2', number: 2, type: 'completion', prompt: 'Cancellation notice required: ____ working days', answer: '10', acceptedAnswers: ['10', 'ten'], explanation: '10 working days.', evidenceRef: 'Paragraph A' },
          { id: 'rg2_3', number: 3, type: 'tfng', prompt: 'New employees can join the bike scheme on day one.', answer: 'FALSE', explanation: 'Must pass three-month probation.', evidenceRef: 'Paragraph C' },
          { id: 'rg2_4', number: 4, type: 'completion', prompt: 'Max bike-and-helmet package value: £____', answer: '1500', acceptedAnswers: ['1500', '1,500'], explanation: 'Up to £1,500.', evidenceRef: 'Paragraph C' },
          { id: 'rg2_5', number: 5, type: 'mcq', prompt: 'Which rule applies to electric bikes?', options: ['A. Motor assist stops above 25 km/h', 'B. Stored outside Gate A', 'C. Managers only'], answer: 'A', explanation: 'Cuts out above 25 km/h.', evidenceRef: 'Paragraph D' },
        ],
      },
    ],
  },
  {
    id: 'starter_reading_gen_studio',
    title: 'Set 3 · Ceramic Workshop Guidelines',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Weekend Ceramic Workshops · Member Rules',
        subtitle: 'Safety, firing fees, and cancellations',
        paragraphs: [
          { label: 'A', text: 'Clay, aprons, and trimming tools are supplied; please tie back hair and wear flat closed-toe shoes.' },
          { label: 'B', text: 'Courses cover firing up to six pieces; extras cost £4 each. Unclaimed pottery is recycled after sixty days.' },
          { label: 'C', text: 'Clay dust contains silica, so dry sweeping is banned; wipe tables with a damp sponge and use the settling sink—never washroom drains.' },
          { label: 'D', text: 'Transferring your spot to a friend is free anytime; full refunds need seven days’ advance cancellation.' },
        ],
        questions: [
          { id: 'rg3_1', number: 1, type: 'tfng', prompt: 'Students must buy their own aprons.', answer: 'FALSE', explanation: 'Aprons are supplied.', evidenceRef: 'Paragraph A' },
          { id: 'rg3_2', number: 2, type: 'completion', prompt: 'Uncollected pottery recycled after ____ days.', answer: '60', acceptedAnswers: ['60', 'sixty'], explanation: 'After sixty days.', evidenceRef: 'Paragraph B' },
          { id: 'rg3_3', number: 3, type: 'short_answer', prompt: 'Substance in dust banning dry sweeping? (ONE WORD)', answer: 'silica', acceptedAnswers: ['silica'], explanation: 'Contains silica.', evidenceRef: 'Paragraph C' },
          { id: 'rg3_4', number: 4, type: 'tfng', prompt: 'Liquid clay goes down washroom sinks with hot water.', answer: 'FALSE', explanation: 'Never pour down washroom drains.', evidenceRef: 'Paragraph C' },
          { id: 'rg3_5', number: 5, type: 'mcq', prompt: 'What if you cancel 3 days early?', options: ['A. Full refund', 'B. Transfer free to a friend instead', 'C. £4 fine'], answer: 'B', explanation: 'Refunds need 7 days; friend transfers are free.', evidenceRef: 'Paragraph D' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_04_apartment_lease',
    title: 'Set 4 · Apartment Tenancy Handbook',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Oakridge Apartments · Resident Move-In Rules',
        subtitle: 'Deliveries, waste sorting, and security deposits',
        paragraphs: [
          { label: 'A', text: 'Furniture deliveries must use the padded service lift between 8 a.m. and 6 p.m. Monday to Saturday; moving trolleys are banned in the carpeted front lobby.' },
          { label: 'B', text: 'Recycling bins in the basement accept clean glass, aluminium cans, and flattened cardboard. Greasy pizza boxes belong in general waste because oil ruins paper pulping.' },
          { label: 'C', text: 'Tenants wishing to repaint accent walls must obtain written landlord approval and restore neutral cream paint before final key handover, or repainting costs are deducted from the deposit.' },
        ],
        questions: [
          { id: 'rg4_1', number: 1, type: 'tfng', prompt: 'Tenants can push furniture trolleys through the carpeted front lobby.', answer: 'FALSE', explanation: 'Banned in the carpeted front lobby.', evidenceRef: 'Paragraph A' },
          { id: 'rg4_2', number: 2, type: 'tfng', prompt: 'Greasy pizza boxes go into cardboard recycling bins.', answer: 'FALSE', explanation: 'Belong in general waste.', evidenceRef: 'Paragraph B' },
          { id: 'rg4_3', number: 3, type: 'completion', prompt: 'Original wall colour required before handover: neutral ____', answer: 'cream', acceptedAnswers: ['cream'], explanation: 'Restore neutral cream paint.', evidenceRef: 'Paragraph C' },
          { id: 'rg4_4', number: 4, type: 'tfng', prompt: 'Tenants pay £20 monthly to rent basement recycling bins.', answer: 'NOT GIVEN', explanation: 'No bin fee mentioned.', evidenceRef: 'Passage-wide' },
          { id: 'rg4_5', number: 5, type: 'completion', prompt: 'Hour service lift closes for deliveries: ____ p.m.', answer: '6', acceptedAnswers: ['6', 'six'], explanation: 'Between 8 a.m. and 6 p.m.', evidenceRef: 'Paragraph A' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_05_office_ergonomics',
    title: 'Set 5 · Hybrid Office Ergonomics Notice',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Staff Workstation & Remote Equipment Allowance',
        subtitle: 'Health safety checks and IT reimbursement rules',
        paragraphs: [
          { label: 'A', text: 'Full-time remote employees may claim up to £250 once every three years toward an adjustable chair, monitor riser, or external keyboard upon submitting itemised VAT receipts.' },
          { label: 'B', text: 'Monitors should sit roughly an arm’s length away with the top bezel level with eye height to reduce neck strain.' },
          { label: 'C', text: 'If you experience persistent wrist tingling, complete the online DSE self-assessment within five days so HR can schedule an occupational therapist video call.' },
        ],
        questions: [
          { id: 'rg5_1', number: 1, type: 'completion', prompt: 'Maximum home-office equipment allowance: £____', answer: '250', acceptedAnswers: ['250'], explanation: 'Up to £250 every three years.', evidenceRef: 'Paragraph A' },
          { id: 'rg5_2', number: 2, type: 'completion', prompt: 'Years between equipment claims: ____', answer: '3', acceptedAnswers: ['3', 'three'], explanation: 'Once every three years.', evidenceRef: 'Paragraph A' },
          { id: 'rg5_3', number: 3, type: 'tfng', prompt: 'Screen tops should sit far above eye level.', answer: 'FALSE', explanation: 'Level with eye height.', evidenceRef: 'Paragraph B' },
          { id: 'rg5_4', number: 4, type: 'completion', prompt: 'Days to submit DSE form if wrist tingles: ____', answer: '5', acceptedAnswers: ['5', 'five'], explanation: 'Within five days.', evidenceRef: 'Paragraph C' },
          { id: 'rg5_5', number: 5, type: 'tfng', prompt: 'Part-time interns receive free broadband subsidies.', answer: 'NOT GIVEN', explanation: 'Broadband subsidies are unmentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_06_consumer_warranty',
    title: 'Set 6 · Electronics Return & Warranty Terms',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Apex Retail · Returns, Repairs & Exchanges',
        subtitle: 'Consumer rights for faulty versus unwanted purchases',
        paragraphs: [
          { label: 'A', text: 'Unopened unwanted gadgets returned within thirty days with an original till receipt qualify for a full refund to your original payment card; opened software licences are non-refundable.' },
          { label: 'B', text: 'Faulty hardware reported within the first six months is repaired or replaced free, including courier pickup.' },
          { label: 'C', text: 'Accidental liquid spills and cracked screens are excluded from standard manufacturer cover unless you registered CarePlus within fourteen days of checkout.' },
        ],
        questions: [
          { id: 'rg6_1', number: 1, type: 'completion', prompt: 'Days allowed to return unopened unwanted items: ____', answer: '30', acceptedAnswers: ['30', 'thirty'], explanation: 'Within thirty days.', evidenceRef: 'Paragraph A' },
          { id: 'rg6_2', number: 2, type: 'tfng', prompt: 'Opened software licences qualify for cash refunds.', answer: 'FALSE', explanation: 'Non-refundable.', evidenceRef: 'Paragraph A' },
          { id: 'rg6_3', number: 3, type: 'completion', prompt: 'Days after purchase to add CarePlus accidental cover: ____', answer: '14', acceptedAnswers: ['14', 'fourteen'], explanation: 'Within fourteen days.', evidenceRef: 'Paragraph C' },
          { id: 'rg6_4', number: 4, type: 'tfng', prompt: 'Courier pickup for early faults costs £10 extra.', answer: 'FALSE', explanation: 'Free including courier pickup.', evidenceRef: 'Paragraph B' },
          { id: 'rg6_5', number: 5, type: 'tfng', prompt: 'Store branches close at 5 p.m. on Sundays.', answer: 'NOT GIVEN', explanation: 'Opening hours not stated.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_07_national_park',
    title: 'Set 7 · Alpine Trail Permits & Camp Safety',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Clearwater Wilderness · Backcountry Regulations',
        subtitle: 'Bear canisters, campfires, and shuttle parking',
        paragraphs: [
          { label: 'A', text: 'Overnight hikers entering North Ridge between June and September require a permit booked online; permits release at 7 a.m. exactly two weeks prior.' },
          { label: 'B', text: 'All food, toothpaste, and scented lotions must be locked inside approved hard-sided bear canisters overnight rather than hung from tree branches.' },
          { label: 'C', text: 'Open wood campfires are strictly banned above 1,800 metres; use portable gas stoves only and pack out every piece of foil and tea-bag litter.' },
        ],
        questions: [
          { id: 'rg7_1', number: 1, type: 'completion', prompt: 'Weeks ahead overnight permits open online: ____', answer: '2', acceptedAnswers: ['2', 'two'], explanation: 'Two weeks prior.', evidenceRef: 'Paragraph A' },
          { id: 'rg7_2', number: 2, type: 'tfng', prompt: 'Hikers should hang food bags from high tree branches overnight.', answer: 'FALSE', explanation: 'Locked inside canisters rather than hung.', evidenceRef: 'Paragraph B' },
          { id: 'rg7_3', number: 3, type: 'completion', prompt: 'Elevation limit above which wood campfires are banned: ____ metres', answer: '1,800', acceptedAnswers: ['1800', '1,800'], explanation: 'Above 1,800 metres.', evidenceRef: 'Paragraph C' },
          { id: 'rg7_4', number: 4, type: 'tfng', prompt: 'Scented lotions must be stored with food in bear canisters.', answer: 'TRUE', explanation: 'All food, toothpaste, and scented lotions.', evidenceRef: 'Paragraph B' },
          { id: 'rg7_5', number: 5, type: 'tfng', prompt: 'Rangers rent hiking poles at the car park.', answer: 'NOT GIVEN', explanation: 'Pole rentals unmentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_08_first_aid',
    title: 'Set 8 · Workplace First-Aid Training Circular',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Annual Staff First-Aid & Fire Marshal Refresher',
        subtitle: 'Course schedule, certification validity, and lunch notice',
        paragraphs: [
          { label: 'A', text: 'Designated floor marshals whose certificates expire before October must attend one full-day refresher on either 12 August or 19 September in Training Suite 3.' },
          { label: 'B', text: 'Practical CPR assessment involves kneeling beside floor mannequins, so wear comfortable trousers and notify trainers beforehand if knee injuries prevent kneeling.' },
          { label: 'C', text: 'Tea and pastries are served at 8:45 a.m.; participants bring their own lunch or use the subsidised staff bistro downstairs.' },
        ],
        questions: [
          { id: 'rg8_1', number: 1, type: 'completion', prompt: 'Room hosting the refresher sessions: Training Suite ____', answer: '3', acceptedAnswers: ['3', 'three'], explanation: 'In Training Suite 3.', evidenceRef: 'Paragraph A' },
          { id: 'rg8_2', number: 2, type: 'tfng', prompt: 'Participants receive a free three-course hot lunch.', answer: 'FALSE', explanation: 'Bring own lunch or use bistro.', evidenceRef: 'Paragraph C' },
          { id: 'rg8_3', number: 3, type: 'completion', prompt: 'Assessment requiring comfortable trousers: practical ____', answer: 'CPR', acceptedAnswers: ['cpr'], explanation: 'Practical CPR assessment.', evidenceRef: 'Paragraph B' },
          { id: 'rg8_4', number: 4, type: 'tfng', prompt: 'Staff with knee pain can inform trainers before class.', answer: 'TRUE', explanation: 'Notify trainers beforehand.', evidenceRef: 'Paragraph B' },
          { id: 'rg8_5', number: 5, type: 'tfng', prompt: 'Parking fees are reimbursed for weekend attendees.', answer: 'NOT GIVEN', explanation: 'Parking is unmentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_09_airline_baggage',
    title: 'Set 9 · Airline Cabin & Lithium Battery Policy',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Skylink Airways · Carry-On & Power-Bank Rules',
        subtitle: 'Bag dimensions, liquids, and spare battery restrictions',
        paragraphs: [
          { label: 'A', text: 'Economy tickets allow one under-seat personal bag (40 x 30 x 20 cm) free; overhead cabin bags up to 10 kg require Priority or Plus fares.' },
          { label: 'B', text: 'Spare lithium-ion power banks up to 100 watt-hours are strictly forbidden inside checked hold suitcases and must travel inside carry-on luggage with terminals taped or pouched.' },
          { label: 'C', text: 'Liquids, gels, and aerosols in containers over 100 ml are confiscated at security unless declared as prescribed liquid medicine or baby formula.' },
        ],
        questions: [
          { id: 'rg9_1', number: 1, type: 'completion', prompt: 'Max weight for overhead cabin bag on Plus fares: ____ kg', answer: '10', acceptedAnswers: ['10', 'ten'], explanation: 'Up to 10 kg.', evidenceRef: 'Paragraph A' },
          { id: 'rg9_2', number: 2, type: 'tfng', prompt: 'Spare power banks must be packed inside checked hold luggage.', answer: 'FALSE', explanation: 'Strictly forbidden in checked suitcases.', evidenceRef: 'Paragraph B' },
          { id: 'rg9_3', number: 3, type: 'completion', prompt: 'Max watt-hour rating for standard power banks: ____', answer: '100', acceptedAnswers: ['100'], explanation: 'Up to 100 watt-hours.', evidenceRef: 'Paragraph B' },
          { id: 'rg9_4', number: 4, type: 'tfng', prompt: 'Prescribed liquid medicine over 100 ml can pass if declared.', answer: 'TRUE', explanation: 'Allowed if declared.', evidenceRef: 'Paragraph C' },
          { id: 'rg9_5', number: 5, type: 'tfng', prompt: 'Economy passengers get complimentary hot meals.', answer: 'NOT GIVEN', explanation: 'Meals unmentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_10_dental_clinic',
    title: 'Set 10 · Dental Clinic Registration & Fees',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Elmwood Dental Practice · New Patient Information',
        subtitle: 'Emergency slots, missed appointments, and payment plans',
        paragraphs: [
          { label: 'A', text: 'Same-day emergency slots open at 8:15 a.m. by telephone for severe toothache, swelling, or knocked-out teeth.' },
          { label: 'B', text: 'Rescheduling requires twenty-four hours’ notice; missed appointments without notice incur a £25 late fee before future bookings are confirmed.' },
          { label: 'C', text: 'Routine check-ups include digital X-rays when clinically needed, and patients may split orthodontic bills across twelve interest-free monthly instalments.' },
        ],
        questions: [
          { id: 'rg10_1', number: 1, type: 'completion', prompt: 'Phone line opening time for same-day emergencies: ____ a.m.', answer: '8:15', acceptedAnswers: ['8.15', '8:15'], explanation: 'Open at 8:15 a.m.', evidenceRef: 'Paragraph A' },
          { id: 'rg10_2', number: 2, type: 'completion', prompt: 'Fee for missing an appointment without 24h notice: £____', answer: '25', acceptedAnswers: ['25'], explanation: '£25 late fee.', evidenceRef: 'Paragraph B' },
          { id: 'rg10_3', number: 3, type: 'completion', prompt: 'Months allowed for interest-free orthodontic plan: ____', answer: '12', acceptedAnswers: ['12', 'twelve'], explanation: 'Twelve interest-free instalments.', evidenceRef: 'Paragraph C' },
          { id: 'rg10_4', number: 4, type: 'tfng', prompt: 'Digital X-rays cost £80 extra on every routine check-up.', answer: 'NOT GIVEN', explanation: 'Extra X-ray price not listed.', evidenceRef: 'Paragraph C' },
          { id: 'rg10_5', number: 5, type: 'tfng', prompt: 'Emergency slots can be requested by phone.', answer: 'TRUE', explanation: 'Open at 8:15 a.m. by telephone.', evidenceRef: 'Paragraph A' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_11_community_garden',
    title: 'Set 11 · Allotment Plot Waiting List & Rules',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Greenacre Municipal Allotments · Tenant Charter',
        subtitle: 'Plot cultivation standards, water butts, and bonfires',
        paragraphs: [
          { label: 'A', text: 'New tenants must cultivate at least seventy-five percent of their plot within six months of signing; overgrown weeds spreading seeds onto neighbours’ beds risk notice.' },
          { label: 'B', text: 'Hosepipe sprinklers are barred to conserve mains water—use watering cans filled from communal dip tanks or personal rainwater butts attached to sheds.' },
          { label: 'C', text: 'Dry garden waste bonfires are allowed only between November and February after 4 p.m. when wind blows away from adjacent houses.' },
        ],
        questions: [
          { id: 'rg11_1', number: 1, type: 'completion', prompt: 'Share of plot that must be cultivated within 6 months: ____%', answer: '75', acceptedAnswers: ['75', 'seventy-five'], explanation: 'At least seventy-five percent.', evidenceRef: 'Paragraph A' },
          { id: 'rg11_2', number: 2, type: 'tfng', prompt: 'Automated hosepipe sprinklers are encouraged in summer.', answer: 'FALSE', explanation: 'Hosepipe sprinklers are barred.', evidenceRef: 'Paragraph B' },
          { id: 'rg11_3', number: 3, type: 'completion', prompt: 'Earliest hour bonfires may be lit in winter: ____ p.m.', answer: '4', acceptedAnswers: ['4', 'four'], explanation: 'After 4 p.m.', evidenceRef: 'Paragraph C' },
          { id: 'rg11_4', number: 4, type: 'tfng', prompt: 'Bonfires are permitted in July.', answer: 'FALSE', explanation: 'Only between November and February.', evidenceRef: 'Paragraph C' },
          { id: 'rg11_5', number: 5, type: 'tfng', prompt: 'Sheds are provided free on every plot.', answer: 'NOT GIVEN', explanation: 'Free sheds unmentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_12_career_mentoring',
    title: 'Set 12 · Graduate Mentoring Programme Guide',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'BridgeUp Career Mentoring · Mentee Handbook',
        subtitle: 'Meeting frequency, confidentiality, and feedback forms',
        paragraphs: [
          { label: 'A', text: 'Pairs commit to one 45-minute conversation every month for six months—either by video or at a public coffee shop near work.' },
          { label: 'B', text: 'Mentees must send an agenda with two discussion goals twenty-four hours prior so mentors can prepare tailored CV or interview advice.' },
          { label: 'C', text: 'Mentors offer guidance only and must never be asked to guarantee job interviews or share internal salary spreadsheets.' },
        ],
        questions: [
          { id: 'rg12_1', number: 1, type: 'completion', prompt: 'Length of each monthly mentoring session: ____ minutes', answer: '45', acceptedAnswers: ['45', 'forty-five'], explanation: '45-minute conversation.', evidenceRef: 'Paragraph A' },
          { id: 'rg12_2', number: 2, type: 'completion', prompt: 'Duration of mentoring programme: ____ months', answer: '6', acceptedAnswers: ['6', 'six'], explanation: 'For six months.', evidenceRef: 'Paragraph A' },
          { id: 'rg12_3', number: 3, type: 'tfng', prompt: 'Mentees are expected to email an agenda one day before meeting.', answer: 'TRUE', explanation: 'Twenty-four hours prior.', evidenceRef: 'Paragraph B' },
          { id: 'rg12_4', number: 4, type: 'tfng', prompt: 'Mentors promise every mentee a guaranteed job interview.', answer: 'FALSE', explanation: 'Must never be asked to guarantee interviews.', evidenceRef: 'Paragraph C' },
          { id: 'rg12_5', number: 5, type: 'tfng', prompt: 'Mentors receive a £500 government bonus.', answer: 'NOT GIVEN', explanation: 'Bonus unmentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_13_ev_charging',
    title: 'Set 13 · Street EV Charger Etiquette Notice',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'City Council Public EV Bays · Usage Rules',
        subtitle: 'Overstay penalties, cable safety, and overnight rates',
        paragraphs: [
          { label: 'A', text: 'Fast 50 kW bays carry a four-hour maximum stay; once charging finishes, drivers get a fifteen-minute grace period before idle fees of £0.40 per minute apply.' },
          { label: 'B', text: 'Slower 7 kW residential lamp-post chargers offer discounted overnight tariffs from 11 p.m. to 7 a.m. with zero idle penalty.' },
          { label: 'C', text: 'Non-electric cars parked inside marked charging bays receive immediate £70 council penalty notices.' },
        ],
        questions: [
          { id: 'rg13_1', number: 1, type: 'completion', prompt: 'Maximum stay allowed at fast 50 kW bays: ____ hours', answer: '4', acceptedAnswers: ['4', 'four'], explanation: 'Four-hour maximum stay.', evidenceRef: 'Paragraph A' },
          { id: 'rg13_2', number: 2, type: 'completion', prompt: 'Grace minutes after charging ends before idle fees: ____', answer: '15', acceptedAnswers: ['15', 'fifteen'], explanation: 'Fifteen-minute grace period.', evidenceRef: 'Paragraph A' },
          { id: 'rg13_3', number: 3, type: 'tfng', prompt: 'Overnight 7 kW lamp-post chargers charge an idle penalty.', answer: 'FALSE', explanation: 'Zero idle penalty.', evidenceRef: 'Paragraph B' },
          { id: 'rg13_4', number: 4, type: 'completion', prompt: 'Fine for petrol cars blocking EV bays: £____', answer: '70', acceptedAnswers: ['70'], explanation: '£70 council penalty.', evidenceRef: 'Paragraph C' },
          { id: 'rg13_5', number: 5, type: 'tfng', prompt: 'Councils supply free adapters for all drivers.', answer: 'NOT GIVEN', explanation: 'Adapters unmentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_14_passport_renewal',
    title: 'Set 14 · Passport Photo & Application Checklist',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Official Travel Document Renewal Guide',
        subtitle: 'Digital photo specs, referee rules, and delivery times',
        paragraphs: [
          { label: 'A', text: 'Photos must display a neutral expression with mouth closed against a plain light-grey or cream background; tinted glasses and hats are rejected unless worn for medical or religious reasons.' },
          { label: 'B', text: 'Applicants replacing damaged documents must send the old passport by tracked post; standard online renewals usually arrive within three weeks.' },
          { label: 'C', text: 'If your appearance has changed significantly—for example, a young child’s renewal—an unrelated professional who has known you for at least two years must countersign.' },
        ],
        questions: [
          { id: 'rg14_1', number: 1, type: 'tfng', prompt: 'Broad smiling photos are preferred on passport applications.', answer: 'FALSE', explanation: 'Neutral expression with mouth closed.', evidenceRef: 'Paragraph A' },
          { id: 'rg14_2', number: 2, type: 'completion', prompt: 'Typical delivery time for standard online renewals: ____ weeks', answer: '3', acceptedAnswers: ['3', 'three'], explanation: 'Within three weeks.', evidenceRef: 'Paragraph B' },
          { id: 'rg14_3', number: 3, type: 'completion', prompt: 'Years a countersigner must have known the applicant: at least ____', answer: '2', acceptedAnswers: ['2', 'two'], explanation: 'At least two years.', evidenceRef: 'Paragraph C' },
          { id: 'rg14_4', number: 4, type: 'tfng', prompt: 'Relatives can act as countersigners.', answer: 'FALSE', explanation: 'Must be an unrelated professional.', evidenceRef: 'Paragraph C' },
          { id: 'rg14_5', number: 5, type: 'tfng', prompt: 'Express one-day printing costs £155.', answer: 'NOT GIVEN', explanation: 'Express fee unmentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_15_gym_freeze',
    title: 'Set 15 · Health Club Freeze & Class Booking',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Harbour Wellness Club · Member Terms',
        subtitle: 'Holiday holds, yoga booking caps, and guest passes',
        paragraphs: [
          { label: 'A', text: 'Members travelling abroad or recovering from injury can freeze billing for one to three months per calendar year at a reduced £5 monthly hold fee.' },
          { label: 'B', text: 'Spin and reformer pilates classes open for app booking seven days ahead; cancelling under three hours before class triggers a forty-eight-hour booking block.' },
          { label: 'C', text: 'Annual members receive two complimentary guest passes per quarter; guests must complete a digital health waiver at reception.' },
        ],
        questions: [
          { id: 'rg15_1', number: 1, type: 'completion', prompt: 'Monthly hold fee during membership freeze: £____', answer: '5', acceptedAnswers: ['5'], explanation: '£5 monthly hold fee.', evidenceRef: 'Paragraph A' },
          { id: 'rg15_2', number: 2, type: 'completion', prompt: 'Days in advance pilates classes open for booking: ____', answer: '7', acceptedAnswers: ['7', 'seven'], explanation: 'Seven days ahead.', evidenceRef: 'Paragraph B' },
          { id: 'rg15_3', number: 3, type: 'completion', prompt: 'Booking suspension length for late cancellations: ____ hours', answer: '48', acceptedAnswers: ['48'], explanation: 'Forty-eight-hour block.', evidenceRef: 'Paragraph B' },
          { id: 'rg15_4', number: 4, type: 'tfng', prompt: 'Guests do not need to sign a health waiver.', answer: 'FALSE', explanation: 'Must complete a digital health waiver.', evidenceRef: 'Paragraph C' },
          { id: 'rg15_5', number: 5, type: 'tfng', prompt: 'Saunas close every Tuesday morning for repairs.', answer: 'NOT GIVEN', explanation: 'Sauna hours unmentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_16_freelance_tax',
    title: 'Set 16 · Freelancer Invoice & Expense Checklist',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Sole Trader Bookkeeping Basics',
        subtitle: 'Record retention, allowable travel, and invoice terms',
        paragraphs: [
          { label: 'A', text: 'Self-employed contractors must retain digital or paper copies of invoices and bank statements for at least five years after the January tax filing deadline.' },
          { label: 'B', text: 'Train fares and hotel rooms for client site visits count as allowable business expenses, whereas everyday clothing and lunches near your regular home office do not.' },
          { label: 'C', text: 'Clear invoices should display a unique sequential reference number, payment due date (typically 14 or 30 days), and bank sort code.' },
        ],
        questions: [
          { id: 'rg16_1', number: 1, type: 'completion', prompt: 'Minimum years contractors must keep tax records: ____', answer: '5', acceptedAnswers: ['5', 'five'], explanation: 'At least five years.', evidenceRef: 'Paragraph A' },
          { id: 'rg16_2', number: 2, type: 'tfng', prompt: 'Everyday clothing can be claimed as a business expense.', answer: 'FALSE', explanation: 'Everyday clothing does not count.', evidenceRef: 'Paragraph B' },
          { id: 'rg16_3', number: 3, type: 'tfng', prompt: 'Digital scans of paper receipts are acceptable.', answer: 'TRUE', explanation: 'Digital or paper copies.', evidenceRef: 'Paragraph A' },
          { id: 'rg16_4', number: 4, type: 'tfng', prompt: 'Late invoices automatically incur a 15% penalty.', answer: 'NOT GIVEN', explanation: 'Late penalty rate not mentioned.', evidenceRef: 'Passage-wide' },
          { id: 'rg16_5', number: 5, type: 'completion', prompt: 'Month of the annual tax filing deadline: ____', answer: 'January', acceptedAnswers: ['january'], explanation: 'January tax filing deadline.', evidenceRef: 'Paragraph A' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_17_home_insulation',
    title: 'Set 17 · Loft Insulation & Draft-Proofing Grant',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Home Energy Upgrade Scheme · Eligibility Guide',
        subtitle: 'EPC ratings, loft depth, and approved installers',
        paragraphs: [
          { label: 'A', text: 'Homeowners and private tenants with landlord consent can apply for grants covering 80% of loft mineral-wool insulation to reach the recommended 270 mm thickness.' },
          { label: 'B', text: 'Properties must currently hold an Energy Performance Certificate (EPC) rated D, E, F, or G; newly built homes rated A or B are excluded.' },
          { label: 'C', text: 'All work must be completed by TrustMark-accredited contractors—do-it-yourself rolls purchased from hardware stores cannot be reimbursed.' },
        ],
        questions: [
          { id: 'rg17_1', number: 1, type: 'completion', prompt: 'Share of loft insulation cost covered by grant: ____%', answer: '80', acceptedAnswers: ['80'], explanation: 'Grants covering 80%.', evidenceRef: 'Paragraph A' },
          { id: 'rg17_2', number: 2, type: 'completion', prompt: 'Target recommended loft insulation thickness: ____ mm', answer: '270', acceptedAnswers: ['270'], explanation: 'Recommended 270 mm thickness.', evidenceRef: 'Paragraph A' },
          { id: 'rg17_3', number: 3, type: 'tfng', prompt: 'New homes rated EPC A qualify for the upgrade grant.', answer: 'FALSE', explanation: 'Rated A or B are excluded.', evidenceRef: 'Paragraph B' },
          { id: 'rg17_4', number: 4, type: 'tfng', prompt: 'Homeowners can claim back receipts for DIY insulation rolls.', answer: 'FALSE', explanation: 'DIY purchases cannot be reimbursed.', evidenceRef: 'Paragraph C' },
          { id: 'rg17_5', number: 5, type: 'tfng', prompt: 'Installers finish most lofts in under two hours.', answer: 'NOT GIVEN', explanation: 'Install duration unmentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_18_blood_donation',
    title: 'Set 18 · Blood Donor Eligibility Leaflet',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Preparing for Your Blood Donation Appointment',
        subtitle: 'Hydration, travel deferrals, and recovery intervals',
        paragraphs: [
          { label: 'A', text: 'Healthy adults aged 17 to 65 weighing over 50 kg may donate roughly 470 ml of whole blood—men wait twelve weeks between visits while women wait sixteen weeks to protect iron stores.' },
          { label: 'B', text: 'Drink 500 ml of water right before entering the chair and eat a savoury meal beforehand; avoid strenuous gym lifting for the rest of the day.' },
          { label: 'C', text: 'Recent tattoos or piercings require a four-month waiting period before booking an appointment.' },
        ],
        questions: [
          { id: 'rg18_1', number: 1, type: 'completion', prompt: 'Minimum donor weight required: ____ kg', answer: '50', acceptedAnswers: ['50'], explanation: 'Weighing over 50 kg.', evidenceRef: 'Paragraph A' },
          { id: 'rg18_2', number: 2, type: 'completion', prompt: 'Weeks women must wait between whole-blood donations: ____', answer: '16', acceptedAnswers: ['16', 'sixteen'], explanation: 'Women wait sixteen weeks.', evidenceRef: 'Paragraph A' },
          { id: 'rg18_3', number: 3, type: 'completion', prompt: 'Months deferral after getting a tattoo: ____', answer: '4', acceptedAnswers: ['4', 'four'], explanation: 'Four-month waiting period.', evidenceRef: 'Paragraph C' },
          { id: 'rg18_4', number: 4, type: 'tfng', prompt: 'Donors are advised to lift heavy weights immediately after donating.', answer: 'FALSE', explanation: 'Avoid strenuous gym lifting.', evidenceRef: 'Paragraph B' },
          { id: 'rg18_5', number: 5, type: 'tfng', prompt: 'Donor clinics stay open until midnight.', answer: 'NOT GIVEN', explanation: 'Closing hours unmentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_19_noise_complaint',
    title: 'Set 19 · Neighbourhood Noise Mediation Guide',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Resolving Residential Noise Disputes',
        subtitle: 'Quiet hours, noise diaries, and council mediation',
        paragraphs: [
          { label: 'A', text: 'Statutory night quiet hours run from 11 p.m. to 7 a.m. Everyday footsteps or crying infants do not count as statutory nuisances, whereas persistent amplified music or barking dogs do.' },
          { label: 'B', text: 'Before requesting a council officer inspection, residents keep a fourteen-day noise log noting exact start/stop times and how sleep or work was disrupted.' },
          { label: 'C', text: 'Free community mediation resolves nearly two-thirds of neighbour disputes amicably without formal legal warning notices.' },
        ],
        questions: [
          { id: 'rg19_1', number: 1, type: 'completion', prompt: 'Hour statutory night quiet period ends: ____ a.m.', answer: '7', acceptedAnswers: ['7', 'seven'], explanation: 'From 11 p.m. to 7 a.m.', evidenceRef: 'Paragraph A' },
          { id: 'rg19_2', number: 2, type: 'tfng', prompt: 'Crying babies count as a statutory noise nuisance.', answer: 'FALSE', explanation: 'Do not count as statutory nuisances.', evidenceRef: 'Paragraph A' },
          { id: 'rg19_3', number: 3, type: 'completion', prompt: 'Days required in a noise log before inspection: ____', answer: '14', acceptedAnswers: ['14', 'fourteen'], explanation: 'Fourteen-day noise log.', evidenceRef: 'Paragraph B' },
          { id: 'rg19_4', number: 4, type: 'tfng', prompt: 'Community mediation charges residents £90 per hour.', answer: 'FALSE', explanation: 'Free community mediation.', evidenceRef: 'Paragraph C' },
          { id: 'rg19_5', number: 5, type: 'tfng', prompt: 'Double-glazed windows are subsidised by police.', answer: 'NOT GIVEN', explanation: 'Window subsidies unmentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
  {
    id: 'rdg_gen_20_pet_microchip',
    title: 'Set 20 · Pet Travel & Microchip Regulations',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Travelling Overseas with Dogs and Cats',
        subtitle: 'ISO microchips, rabies timing, and health certificates',
        paragraphs: [
          { label: 'A', text: 'Pets entering EU ports must carry an ISO-compliant 15-digit microchip implanted prior to or on the same day as their rabies vaccination.' },
          { label: 'B', text: 'Following a first rabies shot, owners must wait twenty-one days before crossing borders and obtain an Animal Health Certificate signed by an official vet within ten days of departure.' },
          { label: 'C', text: 'Dogs also need tapeworm treatment administered by a vet between twenty-four and one hundred and twenty hours before re-entry.' },
        ],
        questions: [
          { id: 'rg20_1', number: 1, type: 'completion', prompt: 'Digits inside an ISO-compliant pet microchip: ____', answer: '15', acceptedAnswers: ['15', 'fifteen'], explanation: '15-digit microchip.', evidenceRef: 'Paragraph A' },
          { id: 'rg20_2', number: 2, type: 'completion', prompt: 'Days to wait after first rabies jab before travel: ____', answer: '21', acceptedAnswers: ['21', 'twenty-one'], explanation: 'Wait twenty-one days.', evidenceRef: 'Paragraph B' },
          { id: 'rg20_3', number: 3, type: 'completion', prompt: 'Max days before departure Health Certificate must be signed: ____', answer: '10', acceptedAnswers: ['10', 'ten'], explanation: 'Within ten days.', evidenceRef: 'Paragraph B' },
          { id: 'rg20_4', number: 4, type: 'tfng', prompt: 'Owners can administer tapeworm tablets themselves at home.', answer: 'FALSE', explanation: 'Administered by a vet.', evidenceRef: 'Paragraph C' },
          { id: 'rg20_5', number: 5, type: 'tfng', prompt: 'Pet ferry cabins sell out faster in August.', answer: 'NOT GIVEN', explanation: 'Ferry booking demand unmentioned.', evidenceRef: 'Passage-wide' },
        ],
      },
    ],
  },
];

// 5 exclusive unseen General Reading sets for Full Mock Bundles #16-#20
export const MOCK_EXCLUSIVE_READING_GEN: ReadingTest[] = [
  {
    id: 'mock_exc_rdg_gen_1',
    title: 'Exclusive Mock A · Co-op Car Sharing Rules',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'ZipWay Neighbourhood Car Club · Driver Guide',
        subtitle: 'Fuel cards, return bays, and mileage caps',
        paragraphs: [
          { label: 'A', text: 'Bookings include 60 free miles per day and fuel via the glovebox PIN card; refuel whenever the tank drops below one-quarter full.' },
          { label: 'B', text: 'Return the vehicle to its dedicated street bay fifteen minutes before your slot ends; late returns without app extension incur a £30 penalty.' },
        ],
        questions: [
          { id: 'mrg1_1', number: 1, type: 'completion', prompt: 'Free daily miles included per booking: ____', answer: '60', acceptedAnswers: ['60'], explanation: '60 free miles per day.', evidenceRef: 'Paragraph A' },
          { id: 'mrg1_2', number: 2, type: 'completion', prompt: 'Penalty for unapproved late car return: £____', answer: '30', acceptedAnswers: ['30'], explanation: '£30 penalty.', evidenceRef: 'Paragraph B' },
          { id: 'mrg1_3', number: 3, type: 'tfng', prompt: 'Drivers pay fuel out of pocket without a fuel card.', answer: 'FALSE', explanation: 'Fuel via glovebox PIN card.', evidenceRef: 'Paragraph A' },
        ],
      },
    ],
  },
  {
    id: 'mock_exc_rdg_gen_2',
    title: 'Exclusive Mock B · Food Allergy Menu Guide',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Harbour Bistro · Allergen & Kitchen Policy',
        subtitle: 'Cross-contact precautions and gluten-free fryers',
        paragraphs: [
          { label: 'A', text: 'Chips are cooked in a dedicated gluten-free fryer, though baked pastries prepared in our main oven may contain airborne wheat flour.' },
          { label: 'B', text: 'Inform your server of severe nut allergies before ordering so a manager supervises plated preparation using sealed utensils.' },
        ],
        questions: [
          { id: 'mrg2_1', number: 1, type: 'tfng', prompt: 'Chips share the same fryer as wheat-battered fish.', answer: 'FALSE', explanation: 'Dedicated gluten-free fryer.', evidenceRef: 'Paragraph A' },
          { id: 'mrg2_2', number: 2, type: 'tfng', prompt: 'Baked pastries carry zero risk of wheat cross-contact.', answer: 'FALSE', explanation: 'May contain airborne wheat flour.', evidenceRef: 'Paragraph A' },
          { id: 'mrg2_3', number: 3, type: 'tfng', prompt: 'Managers oversee meals for guests with severe nut allergies.', answer: 'TRUE', explanation: 'Manager supervises plated prep.', evidenceRef: 'Paragraph B' },
        ],
      },
    ],
  },
  {
    id: 'mock_exc_rdg_gen_3',
    title: 'Exclusive Mock C · Volunteer Trail Crew Manual',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Footpath Conservation Day · Safety Sheet',
        subtitle: 'Tools, tick checks, and weather cancellations',
        paragraphs: [
          { label: 'A', text: 'Meet at Quarry Car Park at 9 a.m.; waterproof gaiters and heavy gloves are supplied, while steel-toe boots are optional.' },
          { label: 'B', text: 'Maintain two arm-lengths spacing when swinging loppers or mattocks, and check ankles for ticks after walking through tall bracken.' },
        ],
        questions: [
          { id: 'mrg3_1', number: 1, type: 'tfng', prompt: 'Volunteers must own steel-toe boots to attend.', answer: 'FALSE', explanation: 'Steel-toe boots are optional.', evidenceRef: 'Paragraph A' },
          { id: 'mrg3_2', number: 2, type: 'completion', prompt: 'Safe working gap when swinging tools: ____ arm-lengths', answer: '2', acceptedAnswers: ['2', 'two'], explanation: 'Two arm-lengths spacing.', evidenceRef: 'Paragraph B' },
          { id: 'mrg3_3', number: 3, type: 'completion', prompt: 'Parasites to check for after walking through bracken: ____', answer: 'ticks', acceptedAnswers: ['ticks'], explanation: 'Check ankles for ticks.', evidenceRef: 'Paragraph B' },
        ],
      },
    ],
  },
  {
    id: 'mock_exc_rdg_gen_4',
    title: 'Exclusive Mock D · Shared Laundry Room Etiquette',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Student Hall Laundry · Operating Hours & Tips',
        subtitle: 'Token app, machine limits, and tumble dryers',
        paragraphs: [
          { label: 'A', text: 'Washers accept QR app payments only (£2.80 per 40-degree cycle) and unlock automatically five minutes after spinning stops.' },
          { label: 'B', text: 'Clean lint traps inside dryers before pressing start, and never dye clothes inside communal drums.' },
        ],
        questions: [
          { id: 'mrg4_1', number: 1, type: 'completion', prompt: 'Cost per 40-degree wash cycle: £____', answer: '2.80', acceptedAnswers: ['2.80'], explanation: '£2.80 per cycle.', evidenceRef: 'Paragraph A' },
          { id: 'mrg4_2', number: 2, type: 'completion', prompt: 'Minutes after spin ends before door unlocks: ____', answer: '5', acceptedAnswers: ['5', 'five'], explanation: 'Five minutes.', evidenceRef: 'Paragraph A' },
          { id: 'mrg4_3', number: 3, type: 'tfng', prompt: 'Fabric dyeing is permitted on weekends.', answer: 'FALSE', explanation: 'Never dye clothes inside communal drums.', evidenceRef: 'Paragraph B' },
        ],
      },
    ],
  },
  {
    id: 'mock_exc_rdg_gen_5',
    title: 'Exclusive Mock E · Staff Parental Leave Guide',
    mode: 'general',
    passages: [
      {
        passageNumber: 1,
        title: 'Northstar Tech · Family Leave & Return Policy',
        subtitle: 'Notice windows, keeping-in-touch days, and flexible hours',
        paragraphs: [
          { label: 'A', text: 'Employees notify HR at least fifteen weeks before the expected week of arrival and may take up to ten paid Keeping-in-Touch days during leave.' },
          { label: 'B', text: 'Upon return, staff may request compressed four-day schedules with a response guaranteed within twenty-eight days.' },
        ],
        questions: [
          { id: 'mrg5_1', number: 1, type: 'completion', prompt: 'Weeks’ notice before due date: at least ____', answer: '15', acceptedAnswers: ['15', 'fifteen'], explanation: 'At least fifteen weeks.', evidenceRef: 'Paragraph A' },
          { id: 'mrg5_2', number: 2, type: 'completion', prompt: 'Max paid Keeping-in-Touch days allowed: ____', answer: '10', acceptedAnswers: ['10', 'ten'], explanation: 'Up to ten days.', evidenceRef: 'Paragraph A' },
          { id: 'mrg5_3', number: 3, type: 'completion', prompt: 'Days HR has to answer flexible-work requests: ____', answer: '28', acceptedAnswers: ['28', 'twenty-eight'], explanation: 'Within twenty-eight days.', evidenceRef: 'Paragraph B' },
        ],
      },
    ],
  },
];
