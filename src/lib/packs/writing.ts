import { WritingTest } from '../types';

export const ACADEMIC_WRITING_SETS: WritingTest[] = [
  {
    id: 'starter_writing_academic',
    title: 'Set 1 · Edinburgh Transport (Line) & Heritage',
    mode: 'academic',
    task1: {
      prompt:
        'The chart below shows the percentage of commuters in Edinburgh using four different modes of transport between 2010 and 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'line',
        title: 'Commuter Mode Share in Central Edinburgh (2010–2024)',
        unit: '%',
        xLabel: 'Year',
        yLabel: 'Share (%)',
        labels: ['2010', '2015', '2020', '2024'],
        series: [
          { name: 'Bus & Tram', color: '#D4A373', values: [34, 38, 36, 44] },
          { name: 'Private Car', color: '#9D7CE0', values: [42, 35, 29, 21] },
          { name: 'Walking', color: '#68A37D', values: [18, 20, 24, 23] },
          { name: 'Cycling', color: '#60A5FA', values: [6, 7, 11, 12] },
        ],
      },
    },
    task2: {
      prompt:
        'Many historic cities spend substantial public funds preserving centuries-old stone buildings rather than constructing modern, energy-efficient housing.\n\nTo what extent do you agree or disagree that preserving architectural heritage should take priority over modern urban development?',
      essayType: 'Opinion',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_bar',
    title: 'Set 2 · University Enrolment (Bar) & Online Study',
    mode: 'academic',
    task1: {
      prompt:
        'The bar chart illustrates international student enrolments (in hundreds) across four faculties at a Scottish university in 2016 and 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'bar',
        title: 'International Enrolments by Faculty (Hundreds)',
        unit: 'hundreds',
        yLabel: 'Students (x100)',
        labels: ['Informatics', 'Business', 'Medicine', 'Humanities'],
        series: [
          { name: '2016', color: '#9D7CE0', values: [14, 22, 9, 13] },
          { name: '2024', color: '#D4A373', values: [29, 27, 15, 11] },
        ],
      },
    },
    task2: {
      prompt:
        'Some educators argue that university lectures should remain primarily online so students worldwide can learn flexibly, while others believe physical campus interaction is irreplaceable.\n\nDiscuss both views and give your own opinion.',
      essayType: 'Discussion',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_pie',
    title: 'Set 3 · Renewable Energy Mix (Pie) & Funding',
    mode: 'academic',
    task1: {
      prompt:
        'The pie chart shows the proportion of electricity generated from five renewable sources in Scotland during 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'pie',
        title: 'Scottish Renewable Electricity Mix (2024)',
        unit: '%',
        labels: ['Onshore Wind', 'Offshore Wind', 'Hydro', 'Bioenergy', 'Solar'],
        series: [{ name: 'Share', values: [48, 26, 15, 7, 4] }],
      },
    },
    task2: {
      prompt:
        'Governments are investing heavily in wind and solar infrastructure to curb carbon emissions, yet critics argue public budgets would deliver faster benefits in hospitals and schools.\n\nDo the advantages of prioritizing green energy subsidies outweigh the disadvantages?',
      essayType: 'Advantages-Disadvantages',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_process',
    title: 'Set 4 · Woollen Tweed Process & Craftsmanship',
    mode: 'academic',
    task1: {
      prompt:
        'The diagram illustrates the traditional stages involved in producing woven Scottish woollen tweed fabric.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'process',
        title: 'Traditional Scottish Tweed Production Process',
        labels: [],
        series: [],
        steps: [
          'Sheep shearing & raw fleece sorting',
          'Scouring (washing wool to remove lanolin)',
          'Natural plant dyeing in vats',
          'Carding & blending coloured fibres',
          'Spinning yarn onto bobbins',
          'Handloom weaving into twill pattern',
          'Peat-water washing & final inspection',
        ],
      },
    },
    task2: {
      prompt:
        'Traditional handmade crafts are steadily disappearing as automated factories produce cheaper everyday goods.\n\nWhat problems does this trend cause, and what measures can societies take to keep traditional skills alive?',
      essayType: 'Problem-Solution',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_05',
    title: 'Set 5 · Global Coffee Exports (Table) & Fair Trade',
    mode: 'academic',
    task1: {
      prompt:
        'The table below compares annual coffee export volumes (in thousands of metric tonnes) across four producing nations between 2018 and 2023.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'table',
        title: 'Coffee Export Volume (Thousand Tonnes)',
        unit: 'k tonnes',
        labels: ['2018', '2020', '2023'],
        series: [
          { name: 'Brazil', values: [2120, 2410, 2580] },
          { name: 'Vietnam', values: [1650, 1520, 1790] },
          { name: 'Colombia', values: [760, 740, 690] },
          { name: 'Ethiopia', values: [240, 270, 345] },
        ],
      },
    },
    task2: {
      prompt:
        'Supermarkets routinely ship fruit, coffee, and vegetables thousands of kilometres year-round rather than relying on seasonal local produce.\n\nDo the benefits of year-round global food availability outweigh the environmental drawbacks?',
      essayType: 'Advantages-Disadvantages',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_06',
    title: 'Set 6 · E-Book vs Print Sales (Line) & Reading',
    mode: 'academic',
    task1: {
      prompt:
        'The line graph shows consumer book expenditure by format (in billions of US dollars) across five OECD countries from 2012 to 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'line',
        title: 'Book Market Revenue by Format (USD Billions)',
        unit: '$B',
        xLabel: 'Year',
        yLabel: 'Revenue ($B)',
        labels: ['2012', '2016', '2020', '2024'],
        series: [
          { name: 'Paperback', color: '#D4A373', values: [18, 16, 15, 16] },
          { name: 'Hardcover', color: '#68A37D', values: [11, 10, 12, 13] },
          { name: 'E-Books', color: '#60A5FA', values: [5, 8, 11, 10] },
          { name: 'Audiobooks', color: '#9D7CE0', values: [2, 4, 9, 14] },
        ],
      },
    },
    task2: {
      prompt:
        'Public libraries are increasingly converting book stacks into digital media labs and co-working lounges.\n\nTo what extent do you agree or disagree that libraries should prioritize digital services over maintaining large physical book collections?',
      essayType: 'Opinion',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_07',
    title: 'Set 7 · Municipal Water Use (Pie) & Conservation',
    mode: 'academic',
    task1: {
      prompt:
        'The pie chart presents the breakdown of household water consumption in a Mediterranean city during the summer months.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'pie',
        title: 'Summer Domestic Water Usage Breakdown',
        unit: '%',
        labels: ['Showers & Baths', 'Toilet Flushing', 'Laundry', 'Garden Irrigation', 'Kitchen & Leaks'],
        series: [{ name: 'Usage', values: [34, 24, 18, 14, 10] }],
      },
    },
    task2: {
      prompt:
        'Freshwater shortages are worsening in rapidly growing coastal regions.\n\nWhat are the primary causes of urban water scarcity, and what practical measures can governments and citizens take to reduce waste?',
      essayType: 'Problem-Solution',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_08',
    title: 'Set 8 · Aluminium Can Recycling (Process) & Packaging',
    mode: 'academic',
    task1: {
      prompt:
        'The flow diagram illustrates the industrial closed-loop cycle used to recycle used aluminium beverage cans into new cans within six weeks.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'process',
        title: 'Closed-Loop Aluminium Can Recycling',
        labels: [],
        series: [],
        steps: [
          'Kerbside collection & magnet sorting',
          'Shredding cans into small uniform chips',
          'High-heat decoating to remove paint & ink',
          'Melting in 750°C furnace into molten metal',
          'Casting into large ingots & rolling thin sheets',
          'Stamping, filling & returning cans to retail',
        ],
      },
    },
    task2: {
      prompt:
        'Some policymakers believe manufacturers should pay a tax on single-use plastic packaging, whereas others argue consumer recycling education is more effective.\n\nDiscuss both views and give your own opinion.',
      essayType: 'Discussion',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_09',
    title: 'Set 9 · Youth Sports Participation (Bar) & Screens',
    mode: 'academic',
    task1: {
      prompt:
        'The bar chart shows weekly participation rates (%) among teenagers aged 13–17 across four sporting categories in Canada in 2014 and 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'bar',
        title: 'Weekly Teen Sport Participation (%)',
        unit: '%',
        yLabel: 'Participants (%)',
        labels: ['Team Sports', 'Swimming', 'Running/Gym', 'Cycling'],
        series: [
          { name: '2014', color: '#9D7CE0', values: [46, 28, 19, 25] },
          { name: '2024', color: '#68A37D', values: [35, 24, 38, 22] },
        ],
      },
    },
    task2: {
      prompt:
        'Fewer school-aged children are joining organized team sports than twenty years ago.\n\nWhy is this happening, and what consequences could this trend have for young people and society?',
      essayType: 'Two-Part',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_10',
    title: 'Set 10 · High-Speed Rail vs Air (Table) & Transit',
    mode: 'academic',
    task1: {
      prompt:
        'The table compares passenger market share (%) between high-speed rail and domestic flights on four major corridors in 2015 and 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'table',
        title: 'Rail Share vs Domestic Aviation (%)',
        unit: '%',
        labels: ['Rail 2015', 'Rail 2024', 'Air 2024'],
        series: [
          { name: 'Madrid–Barcelona', values: [62, 78, 22] },
          { name: 'Tokyo–Osaka', values: [81, 86, 14] },
          { name: 'Paris–Lyon', values: [88, 92, 8] },
          { name: 'Milan–Rome', values: [54, 73, 27] },
        ],
      },
    },
    task2: {
      prompt:
        'Some governments have banned short-haul domestic flights where a high-speed train journey takes under three hours.\n\nTo what extent do you agree or disagree that short-haul flying should be restricted by law?',
      essayType: 'Opinion',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_11',
    title: 'Set 11 · Remote Working Share (Line) & Cities',
    mode: 'academic',
    task1: {
      prompt:
        'The line chart tracks the percentage of full-time employees working at least three days a week from home in four sectors between 2018 and 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'line',
        title: 'Hybrid/Remote Workers by Sector (%)',
        unit: '%',
        xLabel: 'Year',
        yLabel: 'Remote Share (%)',
        labels: ['2018', '2020', '2022', '2024'],
        series: [
          { name: 'Software & IT', color: '#60A5FA', values: [14, 72, 61, 56] },
          { name: 'Finance', color: '#D4A373', values: [7, 64, 42, 34] },
          { name: 'Education', color: '#9D7CE0', values: [4, 58, 19, 12] },
          { name: 'Healthcare Admin', color: '#68A37D', values: [3, 28, 17, 15] },
        ],
      },
    },
    task2: {
      prompt:
        'Empty office towers in business districts are reshaping city centres as hybrid work persists.\n\nWhat problems does lower daily commuter footfall create for cities, and how can urban planners respond?',
      essayType: 'Problem-Solution',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_12',
    title: 'Set 12 · Geothermal Power Plant (Process) & Grid',
    mode: 'academic',
    task1: {
      prompt:
        'The diagram outlines how a binary-cycle geothermal power station generates electricity using underground hot water reservoirs.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'process',
        title: 'Geothermal Electricity Generation Stages',
        labels: [],
        series: [],
        steps: [
          'Pump extracts 160°C brine via production well',
          'Heat exchanger warms secondary organic fluid',
          'Pressurized secondary vapour drives turbine',
          'Generator converts shaft rotation into power',
          'Condenser cools vapour back to liquid loop',
          'Cooled brine returns underground via injection well',
        ],
      },
    },
    task2: {
      prompt:
        'While renewable solar and wind installations have expanded rapidly, many scientists warn that baseload geothermal and nuclear plants receive too little attention.\n\nDiscuss the advantages and disadvantages of investing in multiple clean-energy technologies simultaneously.',
      essayType: 'Advantages-Disadvantages',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_13',
    title: 'Set 13 · Household Waste Composition (Pie) & Tax',
    mode: 'academic',
    task1: {
      prompt:
        'The pie chart illustrates the average composition by weight of household waste collected in Auckland prior to sorting.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'pie',
        title: 'Household Waste by Weight (%)',
        unit: '%',
        labels: ['Food & Garden', 'Paper & Card', 'Plastics', 'Glass', 'Metals & Other'],
        series: [{ name: 'Weight %', values: [41, 23, 16, 11, 9] }],
      },
    },
    task2: {
      prompt:
        'Some municipalities charge households based on the exact weight of non-recyclable rubbish they throw away each week.\n\nIs "pay-as-you-throw" pricing an effective and fair way to cut landfill waste?',
      essayType: 'Opinion',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_14',
    title: 'Set 14 · Museum Visitor Demographics (Bar) & Funding',
    mode: 'academic',
    task1: {
      prompt:
        'The bar chart compares annual visitors (in thousands) to a national science museum by age bracket in 2019 and 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'bar',
        title: 'Science Museum Visitors by Age (Thousands)',
        unit: 'k',
        yLabel: 'Visitors (x1000)',
        labels: ['Under 12', '13–24', '25–44', '45+'],
        series: [
          { name: '2019', color: '#D4A373', values: [310, 180, 290, 240] },
          { name: '2024', color: '#60A5FA', values: [345, 235, 360, 210] },
        ],
      },
    },
    task2: {
      prompt:
        'Some countries offer free admission to all national museums, while others charge tourists a substantial fee while keeping entry free for residents.\n\nDiscuss both approaches and state which you consider preferable.',
      essayType: 'Discussion',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_15',
    title: 'Set 15 · Urban Tree Canopy (Table) & Heatwaves',
    mode: 'academic',
    task1: {
      prompt:
        'The table shows urban tree canopy coverage (%) alongside average summer afternoon surface temperatures (°C) across four districts of a metropolitan area.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'table',
        title: 'Canopy Coverage vs Summer Surface Heat',
        unit: '',
        labels: ['Canopy (%)', 'Parks/Ha', 'Avg Peak °C'],
        series: [
          { name: 'North Hills', values: [38, 14, 29] },
          { name: 'Riverfront', values: [26, 9, 32] },
          { name: 'Central Core', values: [11, 3, 37] },
          { name: 'Industrial East', values: [6, 1, 40] },
        ],
      },
    },
    task2: {
      prompt:
        'Extreme summer heatwaves increasingly endanger residents in densely paved cities.\n\nWhy are lower-income urban districts often hotter than wealthier suburbs, and what steps should city councils take to cool them?',
      essayType: 'Two-Part',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_16',
    title: 'Set 16 · Global Smartphone Shipments (Line) & Repair',
    mode: 'academic',
    task1: {
      prompt:
        'The line chart compares annual sales of new smartphones versus certified refurbished phones worldwide (in millions of units) from 2019 to 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'line',
        title: 'New vs Refurbished Phone Sales (Millions)',
        unit: 'M',
        xLabel: 'Year',
        yLabel: 'Units (Millions)',
        labels: ['2019', '2021', '2023', '2024'],
        series: [
          { name: 'New Devices (x10M)', color: '#9D7CE0', values: [137, 134, 117, 121] },
          { name: 'Refurbished (x10M)', color: '#68A37D', values: [19, 25, 31, 36] },
        ],
      },
    },
    task2: {
      prompt:
        'Many electronics manufacturers design devices with glued batteries and proprietary screws that make independent repairs difficult.\n\nShould governments enforce strict "right-to-repair" laws requiring replaceable components on all consumer gadgets?',
      essayType: 'Opinion',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_17',
    title: 'Set 17 · Seaweed Bioplastic Film (Process) & Oceans',
    mode: 'academic',
    task1: {
      prompt:
        'The diagram details the stages used to manufacture soluble food-packaging film from farmed brown seaweed.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'process',
        title: 'Seaweed Bioplastic Film Manufacturing',
        labels: [],
        series: [],
        steps: [
          'Harvesting farmed kelp from coastal lines',
          'Freshwater rinsing & solar dehydration',
          'Alkali extraction to isolate alginate gel',
          'Blending alginate with plant glycerol',
          'Casting heated slurry onto steel drums',
          'Drying, cutting & rolling compostable film',
        ],
      },
    },
    task2: {
      prompt:
        'Biodegradable packaging is often promoted as an immediate cure for marine litter, yet critics point out it still requires industrial composting facilities.\n\nWhat challenges delay the shift away from conventional plastics, and how can governments accelerate real change?',
      essayType: 'Problem-Solution',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_18',
    title: 'Set 18 · Adult Language Motivations (Pie) & Bilingualism',
    mode: 'academic',
    task1: {
      prompt:
        'The pie chart displays the primary reason cited by 2,400 adult learners for enrolling in foreign-language courses in 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'pie',
        title: 'Adult Language Study Motivations (2024)',
        unit: '%',
        labels: ['Career Growth', 'Travel', 'Cognitive Hobby', 'Family/Heritage', 'University Study'],
        series: [{ name: 'Learners %', values: [38, 26, 16, 12, 8] }],
      },
    },
    task2: {
      prompt:
        'With instant machine-translation earbuds improving every year, some educators question whether compulsory foreign-language classes in secondary schools remain necessary.\n\nDo the benefits of learning a second language in person still outweigh the time required?',
      essayType: 'Advantages-Disadvantages',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_19',
    title: 'Set 19 · Nurse Graduate Retention (Bar) & Healthcare',
    mode: 'academic',
    task1: {
      prompt:
        'The bar chart shows the percentage of newly qualified nurses remaining in public hospital roles after 1 year and 5 years across four countries.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'bar',
        title: 'Public Hospital Nurse Retention Rates (%)',
        unit: '%',
        yLabel: 'Retained (%)',
        labels: ['Norway', 'Canada', 'UK', 'Australia'],
        series: [
          { name: 'After 1 Year', color: '#68A37D', values: [93, 88, 84, 89] },
          { name: 'After 5 Years', color: '#D4A373', values: [81, 69, 61, 72] },
        ],
      },
    },
    task2: {
      prompt:
        'Many countries experience high turnover among doctors and nurses within five years of graduation.\n\nWhy do early-career healthcare staff leave the profession, and what reforms could encourage long-term retention?',
      essayType: 'Problem-Solution',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_ac_20',
    title: 'Set 20 · Library Loans by Media (Table) & Copyright',
    mode: 'academic',
    task1: {
      prompt:
        'The table shows annual borrowing figures (in millions of items) across three media categories in Melbourne public libraries from 2016 to 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'table',
        title: 'Public Library Loans by Format (Millions)',
        unit: 'M',
        labels: ['2016', '2020', '2024'],
        series: [
          { name: 'Print Fiction', values: [6.4, 4.9, 5.8] },
          { name: 'Children Print', values: [5.1, 4.4, 5.6] },
          { name: 'Digital eAudio', values: [1.3, 4.7, 6.9] },
        ],
      },
    },
    task2: {
      prompt:
        'Some writers believe AI models trained on published books represent copyright theft, whereas tech firms argue training mimics human reading.\n\nDiscuss both perspectives and give your own view.',
      essayType: 'Discussion',
      minWords: 250,
    },
  },
];

export const GENERAL_WRITING_SETS: WritingTest[] = [
  {
    id: 'starter_writing_general',
    title: 'Set 1 · Lost Camera Letter & Remote Work',
    mode: 'general',
    task1: {
      prompt:
        'You recently spent a week volunteering at a historic garden in Edinburgh, but you left your camera bag in the staff locker room.\n\nWrite a letter to the volunteer coordinator. In your letter:\n• thank them for the experience\n• describe the bag and where you think you left it\n• suggest how you can arrange to collect it or have it posted.',
      minWords: 150,
      letterTone: 'semi-formal',
    },
    task2: {
      prompt:
        'Nowadays many professionals choose to work remotely from cafes or home rather than commuting to a city-centre office.\n\nDo the advantages of this trend outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience.',
      essayType: 'Advantages-Disadvantages',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_formal',
    title: 'Set 2 · Noise Complaint Letter & City Traffic',
    mode: 'general',
    task1: {
      prompt:
        'Overnight road repairs outside your apartment building have been causing severe noise after midnight for the past week.\n\nWrite a letter to the local city council. In your letter:\n• explain where you live and what the problem is\n• describe how the noise affects residents\n• state what action you want the council to take.',
      minWords: 150,
      letterTone: 'formal',
    },
    task2: {
      prompt:
        'In many busy cities, private vehicles cause severe congestion and air pollution.\n\nWhat are the main causes of this problem, and what practical solutions can city authorities introduce?',
      essayType: 'Problem-Solution',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_informal',
    title: 'Set 3 · Festival Invite Letter & Leisure Time',
    mode: 'general',
    task1: {
      prompt:
        'An old friend from overseas is considering visiting you during Edinburgh’s summer arts festival in August.\n\nWrite a letter to your friend. In your letter:\n• explain why August is a special time to visit\n• suggest two activities or places you could explore together\n• advise them on what clothes and accommodation to prepare.',
      minWords: 150,
      letterTone: 'informal',
    },
    task2: {
      prompt:
        'Many people today spend almost all of their free time looking at screens rather than engaging in outdoor hobbies or face-to-face activities.\n\nTo what extent do you agree or disagree that digital entertainment has made leisure time less fulfilling?',
      essayType: 'Opinion',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_twopart',
    title: 'Set 4 · Study Leave Request & Career Shifts',
    mode: 'general',
    task1: {
      prompt:
        'You have been accepted into a short evening course that overlaps with your Friday afternoon work shift for the next two months.\n\nWrite a letter to your manager. In your letter:\n• explain what the course is and why it is useful for your job\n• propose how you can make up the missed Friday hours\n• ask for approval to adjust your schedule.',
      minWords: 150,
      letterTone: 'formal',
    },
    task2: {
      prompt:
        'Nowadays workers rarely stay in a single profession for life and frequently switch industries mid-career.\n\nWhy is this happening, and is it mainly a positive or negative development for society?',
      essayType: 'Two-Part',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_05',
    title: 'Set 5 · Faulty Appliance Refund & Consumer Habits',
    mode: 'general',
    task1: {
      prompt:
        'Last month you bought a kitchen blender online, and the motor stopped working after only three uses.\n\nWrite a letter to the store’s customer service department. In your letter:\n• give details of the purchase and order reference\n• explain what went wrong with the appliance\n• say what resolution you expect.',
      minWords: 150,
      letterTone: 'formal',
    },
    task2: {
      prompt:
        'People today replace household appliances and phones much more frequently than previous generations did.\n\nWhat causes this throwaway culture, and how can individuals and businesses reduce waste?',
      essayType: 'Problem-Solution',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_06',
    title: 'Set 6 · Neighbour Dog Barking & Apartment Living',
    mode: 'general',
    task1: {
      prompt:
        'Your next-door neighbour recently adopted a dog that barks loudly whenever they leave for work early in the morning.\n\nWrite a letter to your neighbour. In your letter:\n• introduce yourself politely\n• explain when the barking disturbs your household\n• suggest practical ways you could work together on a solution.',
      minWords: 150,
      letterTone: 'semi-formal',
    },
    task2: {
      prompt:
        'More families with children and pets are living in high-rise city apartments instead of detached suburban houses.\n\nDo the advantages of high-density apartment living outweigh the disadvantages?',
      essayType: 'Advantages-Disadvantages',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_07',
    title: 'Set 7 · House-Sitting Thanks & Neighbourhood Bonds',
    mode: 'general',
    task1: {
      prompt:
        'A close friend watered your plants and collected your post while you were away on a two-week work trip.\n\nWrite a letter to thank your friend. In your letter:\n• express your gratitude for their help\n• mention something small you brought back as a gift\n• invite them over for dinner next weekend.',
      minWords: 150,
      letterTone: 'informal',
    },
    task2: {
      prompt:
        'Many neighbours in large cities barely know each other’s names compared with fifty years ago.\n\nWhy have local community ties weakened, and what can residents do to rebuild trust?',
      essayType: 'Problem-Solution',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_08',
    title: 'Set 8 · Gym Membership Freeze & Fitness Culture',
    mode: 'general',
    task1: {
      prompt:
        'You injured your ankle playing tennis and will be unable to use your local sports club for the next ten weeks.\n\nWrite a letter to the club manager. In your letter:\n• explain your situation and membership details\n• request a temporary freeze on monthly payments\n• ask whether a medical note is needed.',
      minWords: 150,
      letterTone: 'formal',
    },
    task2: {
      prompt:
        'Some people believe governments should subsidize gym memberships to reduce healthcare costs, while others think personal fitness is solely an individual responsibility.\n\nDiscuss both views and give your opinion.',
      essayType: 'Discussion',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_09',
    title: 'Set 9 · Charity Event Speaker Invite & Volunteering',
    mode: 'general',
    task1: {
      prompt:
        'You are helping organize a weekend community fundraiser for a local youth literacy charity.\n\nWrite a letter to a well-known local author inviting them to speak. In your letter:\n• describe the event and its date and venue\n• explain why their talk would inspire attendees\n• mention travel or fee arrangements you can offer.',
      minWords: 150,
      letterTone: 'semi-formal',
    },
    task2: {
      prompt:
        'High school students in some countries must complete mandatory community service hours before graduating.\n\nTo what extent do you agree or disagree that volunteering should be compulsory for teenagers?',
      essayType: 'Opinion',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_10',
    title: 'Set 10 · Flight Delay Compensation & Tourism',
    mode: 'general',
    task1: {
      prompt:
        'Your recent international flight was delayed by nine hours, causing you to miss a pre-booked hotel night and airport transfer.\n\nWrite a letter to the airline. In your letter:\n• provide your flight number and booking reference\n• detail the extra costs you incurred\n• request compensation and reimbursement.',
      minWords: 150,
      letterTone: 'formal',
    },
    task2: {
      prompt:
        'Budget airlines have made international weekend trips affordable for millions of travellers.\n\nIs cheap air travel mostly beneficial or harmful when environmental and social impacts are considered?',
      essayType: 'Two-Part',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_11',
    title: 'Set 11 · Moving Cities News & Work-Life Balance',
    mode: 'general',
    task1: {
      prompt:
        'You have accepted a new job in another city and will be relocating next month.\n\nWrite a letter to a close friend to tell them the news. In your letter:\n• explain what your new role involves\n• describe what kind of neighbourhood you hope to rent in\n• suggest meeting up before you pack.',
      minWords: 150,
      letterTone: 'informal',
    },
    task2: {
      prompt:
        'Many employees feel pressured to answer work messages late in the evening and on weekends.\n\nDo the benefits of constant connectivity outweigh the harm to mental wellbeing?',
      essayType: 'Advantages-Disadvantages',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_12',
    title: 'Set 12 · Landlord Heating Repair & Housing Quality',
    mode: 'general',
    task1: {
      prompt:
        'The hot-water boiler in your rented flat has been breaking down repeatedly for two weeks.\n\nWrite a letter to your landlord. In your letter:\n• describe the fault and previous repair attempts\n• explain how it is affecting daily life\n• request an urgent inspection by a certified engineer.',
      minWords: 150,
      letterTone: 'semi-formal',
    },
    task2: {
      prompt:
        'Rent prices in major cities have risen much faster than average wages over the past decade.\n\nWhat problems does unaffordable housing create for a city, and what policies could ease the pressure?',
      essayType: 'Problem-Solution',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_13',
    title: 'Set 13 · Job Reference Request & Workplace Ethics',
    mode: 'general',
    task1: {
      prompt:
        'You are applying for a senior team-leader position at another company and need a written reference from your former supervisor.\n\nWrite a letter to your former supervisor. In your letter:\n• remind them of the projects you worked on together\n• describe the new role you are applying for\n• ask if they are willing to act as your referee by next Friday.',
      minWords: 150,
      letterTone: 'semi-formal',
    },
    task2: {
      prompt:
        'Some employers judge applicants mainly by university degrees, while others prioritize practical experience and portfolio work.\n\nDiscuss both approaches and state which you think is fairer.',
      essayType: 'Discussion',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_14',
    title: 'Set 14 · Wedding Decline Letter & Traditions',
    mode: 'general',
    task1: {
      prompt:
        'Your cousin invited you to their wedding overseas, but an unavoidable work commitment prevents you from attending.\n\nWrite a letter to your cousin. In your letter:\n• congratulate them warmly\n• explain why you cannot travel on that date\n• propose how you can celebrate with them soon afterward.',
      minWords: 150,
      letterTone: 'informal',
    },
    task2: {
      prompt:
        'Modern weddings and celebrations have become extremely expensive social events.\n\nWhy do people spend so much money on one-day celebrations, and is this trend positive or negative?',
      essayType: 'Two-Part',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_15',
    title: 'Set 15 · Library Book Extension & Public Services',
    mode: 'general',
    task1: {
      prompt:
        'You borrowed several reference books from a municipal library for a certification exam, but you have fallen ill and cannot return them on time.\n\nWrite a letter to the head librarian. In your letter:\n• give your library card number and the book titles\n• explain why you need a two-week extension\n• ask them to waive any late fines.',
      minWords: 150,
      letterTone: 'formal',
    },
    task2: {
      prompt:
        'Some local governments cut funding for public parks and libraries to reduce taxes, while others protect public spaces at all costs.\n\nTo what extent do you agree or disagree that free public spaces are vital for healthy cities?',
      essayType: 'Opinion',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_16',
    title: 'Set 16 · Colleague Farewell Card & Team Culture',
    mode: 'general',
    task1: {
      prompt:
        'A long-serving colleague in your department is retiring next month, and your team is organizing a surprise dinner.\n\nWrite a letter to a former teammate who left the company last year. In your letter:\n• share the news about the retirement\n• give the date, venue, and gift collection details\n• invite them to attend or send a video message.',
      minWords: 150,
      letterTone: 'informal',
    },
    task2: {
      prompt:
        'In many workplaces, older experienced staff are encouraged to retire early to make room for younger workers.\n\nDo the advantages of encouraging early retirement outweigh the disadvantages?',
      essayType: 'Advantages-Disadvantages',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_17',
    title: 'Set 17 · Cycling Lane Petition & Road Safety',
    mode: 'general',
    task1: {
      prompt:
        'A busy crossroads near a primary school lacks safe pedestrian crossings and protected bicycle lanes.\n\nWrite a letter to your local transport department. In your letter:\n• identify the exact junction and safety hazards\n• give examples of near-misses you have witnessed\n• propose specific safety upgrades.',
      minWords: 150,
      letterTone: 'formal',
    },
    task2: {
      prompt:
        'Lowering urban speed limits to 30 km/h improves cyclist safety, yet many motorists complain it worsens congestion.\n\nDiscuss both views and give your own opinion.',
      essayType: 'Discussion',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_18',
    title: 'Set 18 · Language Tandem Partner & Communication',
    mode: 'general',
    task1: {
      prompt:
        'You saw an advert on a university noticeboard from an exchange student looking for a conversational language partner.\n\nWrite a letter to introduce yourself. In your letter:\n• describe your current language level and goals\n• explain how you can help them practise in return\n• suggest a time and cafe to meet for a first chat.',
      minWords: 150,
      letterTone: 'semi-formal',
    },
    task2: {
      prompt:
        'Online courses and mobile apps have made self-study far more accessible than attending evening language classes.\n\nWhat are the advantages and disadvantages of learning a new skill purely online?',
      essayType: 'Advantages-Disadvantages',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_19',
    title: 'Set 19 · Restaurant Catering Praise & Food Standards',
    mode: 'general',
    task1: {
      prompt:
        'You recently hired a local catering company to provide food for a family anniversary dinner, and their service exceeded expectations.\n\nWrite a letter to the company owner. In your letter:\n• specify the date and menu you ordered\n• praise particular dishes and staff members\n• recommend how they could showcase vegan options more clearly.',
      minWords: 150,
      letterTone: 'semi-formal',
    },
    task2: {
      prompt:
        'Fast-food chains and food-delivery apps are rapidly replacing home-cooked family meals in many countries.\n\nWhy is this happening, and what effects does it have on family health and budgets?',
      essayType: 'Two-Part',
      minWords: 250,
    },
  },
  {
    id: 'starter_writing_gen_20',
    title: 'Set 20 · Holiday Cottage Recommendation & Leisure',
    mode: 'general',
    task1: {
      prompt:
        'Your friend plans to rent a quiet countryside cottage for a week of hiking this autumn and asked for suggestions.\n\nWrite a letter to your friend. In your letter:\n• recommend a place you stayed previously\n• describe the walking trails and nearby village\n• warn them about one minor inconvenience to pack for.',
      minWords: 150,
      letterTone: 'informal',
    },
    task2: {
      prompt:
        'Modern workers often fail to take their full annual holiday allowance because of workload fears.\n\nWhat causes this reluctance to rest, and what can companies do to protect employees’ time off?',
      essayType: 'Problem-Solution',
      minWords: 250,
    },
  },
];

// 5 UNSEEN EXCLUSIVE SETS ONLY FOR FULL MOCK BUNDLES #16-#20
export const MOCK_EXCLUSIVE_WRITING_AC: WritingTest[] = [
  {
    id: 'mock_excl_writing_ac_16',
    title: 'Exclusive Mock A · Desalination Energy (Bar) & Oceans',
    mode: 'academic',
    task1: {
      prompt:
        'The bar chart compares the energy cost (kWh per cubic metre) of four seawater desalination methods in 2010 and 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'bar',
        title: 'Desalination Energy Use (kWh/m³)',
        unit: 'kWh',
        yLabel: 'kWh / m³',
        labels: ['Thermal MSF', 'MED Thermal', 'Standard RO', 'Energy-Recovery RO'],
        series: [
          { name: '2010', color: '#9D7CE0', values: [18, 13, 5, 4] },
          { name: '2024', color: '#68A37D', values: [15, 10, 3.6, 2.7] },
        ],
      },
    },
    task2: {
      prompt:
        'Arid coastal nations increasingly rely on energy-intensive desalination plants to guarantee drinking water.\n\nDo the benefits of expanding desalination outweigh the environmental risks to marine ecosystems?',
      essayType: 'Advantages-Disadvantages',
      minWords: 250,
    },
  },
  {
    id: 'mock_excl_writing_ac_17',
    title: 'Exclusive Mock B · Lithium Battery Recovery (Process)',
    mode: 'academic',
    task1: {
      prompt:
        'The diagram shows the hydrometallurgical process used to recover cobalt and lithium from retired electric-vehicle batteries.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'process',
        title: 'EV Battery Metal Recovery Cycle',
        labels: [],
        series: [],
        steps: [
          'Safe electrical discharge & module disassembly',
          'Mechanical shredding into "black mass" powder',
          'Acid leaching to dissolve nickel, cobalt & lithium',
          'Solvent extraction separating pure metal salts',
          'Precipitation into battery-grade cathode precursors',
        ],
      },
    },
    task2: {
      prompt:
        'Electric vehicles reduce tailpipe emissions, yet mining minerals for giant batteries carries major ecological costs.\n\nShould governments subsidize smaller urban e-bikes and public transit instead of private electric cars?',
      essayType: 'Opinion',
      minWords: 250,
    },
  },
  {
    id: 'mock_excl_writing_ac_18',
    title: 'Exclusive Mock C · Sleep Hours by Age (Table) & Work',
    mode: 'academic',
    task1: {
      prompt:
        'The table reports average nightly sleep duration (hours) and percentage reporting daytime fatigue across four age groups in Japan in 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'table',
        title: 'Nightly Sleep & Fatigue by Age Group (2024)',
        unit: '',
        labels: ['Weekday Hrs', 'Weekend Hrs', 'Fatigue (%)'],
        series: [
          { name: '18–25', values: [6.4, 8.1, 48] },
          { name: '26–40', values: [6.1, 7.6, 54] },
          { name: '41–60', values: [6.3, 7.2, 41] },
          { name: '61+', values: [7.1, 7.3, 24] },
        ],
      },
    },
    task2: {
      prompt:
        'Chronic sleep deprivation among working-age adults has risen alongside 24-hour digital work culture.\n\nWhat are the primary causes of adult sleep loss, and what steps can employers and individuals take to address it?',
      essayType: 'Problem-Solution',
      minWords: 250,
    },
  },
  {
    id: 'mock_excl_writing_ac_19',
    title: 'Exclusive Mock D · Global Freight Modes (Pie) & Trade',
    mode: 'academic',
    task1: {
      prompt:
        'The pie chart illustrates the share of global merchandise trade measured by total weight (tonnes) across four transport modes in 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'pie',
        title: 'Global Freight Weight by Mode (2024)',
        unit: '%',
        labels: ['Maritime Shipping', 'Road Haulage', 'Rail Freight', 'Air Cargo'],
        series: [{ name: 'Weight %', values: [79, 13, 7, 1] }],
      },
    },
    task2: {
      prompt:
        'Some economists argue countries should shorten supply chains and manufacture essential goods domestically, even if retail prices increase.\n\nDiscuss both views and give your own opinion.',
      essayType: 'Discussion',
      minWords: 250,
    },
  },
  {
    id: 'mock_excl_writing_ac_20',
    title: 'Exclusive Mock E · Preventive Checkups (Line) & Health',
    mode: 'academic',
    task1: {
      prompt:
        'The line graph shows the percentage of adults over 40 attending annual preventive health screenings across three regions from 2012 to 2024.\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      minWords: 150,
      chart: {
        kind: 'line',
        title: 'Preventive Screening Attendance Over Age 40 (%)',
        unit: '%',
        xLabel: 'Year',
        yLabel: 'Attendance (%)',
        labels: ['2012', '2016', '2020', '2024'],
        series: [
          { name: 'Nordic Region', color: '#68A37D', values: [64, 69, 61, 76] },
          { name: 'Western Europe', color: '#D4A373', values: [51, 56, 44, 63] },
          { name: 'North America', color: '#60A5FA', values: [48, 52, 39, 55] },
        ],
      },
    },
    task2: {
      prompt:
        'Public healthcare budgets spend far more on treating chronic disease than on preventive nutrition and exercise programmes.\n\nWhy does curative care absorb most funding, and should budgets shift heavily toward prevention?',
      essayType: 'Two-Part',
      minWords: 250,
    },
  },
];

export const MOCK_EXCLUSIVE_WRITING_GEN: WritingTest[] = [
  {
    id: 'mock_excl_writing_gen_16',
    title: 'Exclusive Mock A · Museum Tour Feedback & Heritage',
    mode: 'general',
    task1: {
      prompt:
        'You recently attended a guided evening tour at a science museum, and one of the interactive exhibits was out of order.\n\nWrite a letter to the museum director. In your letter:\n• say what you enjoyed about the tour\n• mention which exhibit was broken and why it disappointed visitors\n• suggest how the museum can communicate closures before booking.',
      minWords: 150,
      letterTone: 'formal',
    },
    task2: {
      prompt:
        'Virtual museum tours allow anyone worldwide to view famous artefacts online.\n\nDo online collections reduce the need for young people to visit physical museums?',
      essayType: 'Opinion',
      minWords: 250,
    },
  },
  {
    id: 'mock_excl_writing_gen_17',
    title: 'Exclusive Mock B · Shared Flat Rules & Independence',
    mode: 'general',
    task1: {
      prompt:
        'A friend is moving into your shared apartment next month while their new flat is renovated.\n\nWrite a letter to your friend. In your letter:\n• welcome them and confirm the move-in date\n• explain how bills and cleaning duties are divided\n• tell them what household items they do not need to pack.',
      minWords: 150,
      letterTone: 'informal',
    },
    task2: {
      prompt:
        'Young adults today often live with parents or flatmates well into their late twenties instead of buying a home early.\n\nWhat causes delayed independent living, and is it largely positive or negative?',
      essayType: 'Two-Part',
      minWords: 250,
    },
  },
  {
    id: 'mock_excl_writing_gen_18',
    title: 'Exclusive Mock C · Software Subscription Cancel & Privacy',
    mode: 'general',
    task1: {
      prompt:
        'You cancelled an annual cloud-storage subscription two weeks before renewal, yet the company still charged your credit card.\n\nWrite a letter to the billing team. In your letter:\n• provide your account email and charge date\n• attach or reference your cancellation confirmation\n• demand a full refund within seven working days.',
      minWords: 150,
      letterTone: 'formal',
    },
    task2: {
      prompt:
        'Subscription pricing has replaced one-time purchases for everything from software to heated car seats.\n\nDo subscription models benefit consumers through updates, or unfairly exploit customers?',
      essayType: 'Discussion',
      minWords: 250,
    },
  },
  {
    id: 'mock_excl_writing_gen_19',
    title: 'Exclusive Mock D · Local Bakery Job Application & Skills',
    mode: 'general',
    task1: {
      prompt:
        'A small artisan bakery near your home has advertised for a weekend part-time barista and counter assistant.\n\nWrite a letter applying for the position. In your letter:\n• explain why you enjoy their bakery and want to work there\n• highlight relevant customer-service or food experience\n• state the hours you are available.',
      minWords: 150,
      letterTone: 'semi-formal',
    },
    task2: {
      prompt:
        'Many university students take part-time hospitality or retail jobs alongside full-time degrees.\n\nDo the benefits of working during university outweigh potential harm to academic grades?',
      essayType: 'Advantages-Disadvantages',
      minWords: 250,
    },
  },
  {
    id: 'mock_excl_writing_gen_20',
    title: 'Exclusive Mock E · Borrowing Camping Gear & Nature',
    mode: 'general',
    task1: {
      prompt:
        'You are planning a three-day coastal camping hike next weekend and want to borrow a lightweight two-person tent from a friend.\n\nWrite a letter to your friend. In your letter:\n• explain where you are hiking and for how long\n• ask if you can borrow their tent and sleeping mat\n• promise how you will clean and return the gear.',
      minWords: 150,
      letterTone: 'informal',
    },
    task2: {
      prompt:
        'Popular national parks suffer from litter and overcrowded trails during holiday weekends.\n\nWhat problems does mass outdoor tourism cause, and how can park rangers protect fragile landscapes?',
      essayType: 'Problem-Solution',
      minWords: 250,
    },
  },
];
