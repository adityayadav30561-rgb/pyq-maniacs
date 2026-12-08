import type { SubjectId } from './subjects';

/**
 * SAMPLE QUESTIONS written for the design demo. They are not real PYQs: the `year` tags
 * are placeholders so the year-wise browser has something to show. Replace this file
 * with the real question bank in phase 4.
 *
 * `access`: 'free' items are open to every visitor; 'enrolled' items will need a login
 * with an enrolled email once phase 2 lands.
 */
export type Access = 'free' | 'enrolled';

export type Question = {
  id: string;
  subject: SubjectId;
  year: number;
  q: string;
  o: [string, string, string, string];
  a: 0 | 1 | 2 | 3;
  e: string;
  access: Access;
};

type Raw = [string, [string, string, string, string], 0 | 1 | 2 | 3, string];

const BANK: Record<SubjectId, Raw[]> = {
  gma: [
    ['Find the next term: 2, 6, 12, 20, 30, ?', ['40', '42', '44', '36'], 1, 'Each term is n(n+1): 6 × 7 = 42.'],
    ['A train 150 m long passes a pole in 15 seconds. What is its speed?', ['32 km/h', '36 km/h', '40 km/h', '45 km/h'], 1, '150 m ÷ 15 s = 10 m/s, and 10 × 18/5 = 36 km/h.'],
    ['5 workers finish a job in 12 days. How many days will 6 workers take?', ['8', '9', '10', '11'], 2, 'Work = 5 × 12 = 60 worker-days; 60 ÷ 6 = 10 days.'],
    ['Which number is the odd one out?', ['121', '144', '169', '190'], 3, '121, 144 and 169 are perfect squares; 190 is not.'],
    ['Simple interest on ₹5,000 at 8% a year for 3 years is:', ['₹1,000', '₹1,200', '₹1,250', '₹1,500'], 1, 'SI = P × R × T ÷ 100 = 5000 × 8 × 3 ÷ 100 = ₹1,200.'],
    ['What is the angle between the hands of a clock at 3:00?', ['60°', '75°', '90°', '120°'], 2, 'Each hour mark is 30°; three marks apart gives 90°.'],
    ['If COLD is coded as DPME, how is WARM coded?', ['XBSN', 'XBTN', 'VZQL', 'XCSN'], 0, 'Each letter moves one place forward: W→X, A→B, R→S, M→N.'],
    ['What is 20% of 30% of 500?', ['15', '30', '50', '60'], 1, '30% of 500 = 150, and 20% of 150 = 30.'],
    ['Two numbers are in the ratio 3 : 5 and add up to 64. The larger number is:', ['24', '36', '40', '45'], 2, '64 ÷ 8 = 8 per part, so the larger is 5 × 8 = 40.'],
    ['A man walks 4 km north, turns right and walks 3 km. How far is he from the start?', ['5 km', '6 km', '7 km', '1 km'], 0, 'The legs are at right angles: √(4² + 3²) = 5 km.'],
    ['An article bought for ₹400 is sold for ₹500. The profit percentage is:', ['20%', '25%', '30%', '15%'], 1, 'Profit ₹100 on a cost of ₹400 is 25%.'],
    ['What is the average of the first 10 natural numbers?', ['5', '5.5', '6', '10'], 1, 'Sum = 55; 55 ÷ 10 = 5.5.'],
  ],
  science: [
    ['The SI unit of force is the:', ['joule', 'watt', 'newton', 'pascal'], 2, 'One newton accelerates 1 kg at 1 m/s².'],
    ['Scurvy is caused by a deficiency of:', ['Vitamin A', 'Vitamin B12', 'Vitamin C', 'Vitamin D'], 2, 'Vitamin C (ascorbic acid) is needed to make collagen.'],
    ['The chemical formula of common salt is:', ['NaCl', 'KCl', 'Na₂CO₃', 'NaHCO₃'], 0, 'Common salt is sodium chloride.'],
    ['Which organelle is called the powerhouse of the cell?', ['Ribosome', 'Nucleus', 'Golgi body', 'Mitochondrion'], 3, 'Mitochondria make most of the cell’s ATP.'],
    ['Which gas makes up most of Earth’s atmosphere?', ['Oxygen', 'Nitrogen', 'Argon', 'Carbon dioxide'], 1, 'Nitrogen is about 78% of dry air.'],
    ['The pH of pure water at 25 °C is:', ['0', '5', '7', '14'], 2, 'Pure water is neutral, pH 7.'],
    ['Which blood group is known as the universal donor?', ['A', 'B', 'AB', 'O'], 3, 'O negative red cells carry no A, B or Rh antigens.'],
    ['The speed of light in vacuum is about:', ['3 × 10⁶ m/s', '3 × 10⁸ m/s', '3 × 10¹⁰ m/s', '3 × 10⁵ m/s'], 1, 'About 300,000 km per second.'],
    ['The hardest natural substance is:', ['Quartz', 'Graphite', 'Diamond', 'Topaz'], 2, 'Diamond tops the Mohs scale at 10.'],
    ['Insulin is produced by the:', ['liver', 'pancreas', 'kidney', 'thyroid'], 1, 'Beta cells in the pancreas’ islets of Langerhans secrete insulin.'],
    ['Short-sightedness (myopia) is corrected with a:', ['convex lens', 'concave lens', 'cylindrical lens', 'bifocal prism'], 1, 'A diverging (concave) lens moves the image back onto the retina.'],
    ['Which planet is known as the Red Planet?', ['Venus', 'Jupiter', 'Mars', 'Mercury'], 2, 'Iron oxide in its soil gives Mars its colour.'],
  ],
  current: [
    ['Which country held the G20 presidency and hosted the 2023 summit?', ['Indonesia', 'India', 'Brazil', 'Japan'], 1, 'The 18th G20 summit was held in New Delhi in September 2023.'],
    ['Chandrayaan-3’s lander touched down near which part of the Moon in August 2023?', ['North pole', 'Equator', 'South pole', 'Far side centre'], 2, 'India became the first country to land near the lunar south pole.'],
    ['ISRO’s first space-based mission to study the Sun is:', ['Aditya-L1', 'Surya-1', 'Mangalyaan-2', 'Gaganyaan'], 0, 'Aditya-L1 was launched in September 2023 towards the L1 point.'],
    ['The UN declared 2023 the International Year of:', ['Pulses', 'Millets', 'Rice', 'Soil'], 1, 'The proposal came from India.'],
    ['INS Vikrant, commissioned in 2022, is India’s first indigenously built:', ['submarine', 'destroyer', 'aircraft carrier', 'frigate'], 2, 'It was built by Cochin Shipyard.'],
    ['The Nari Shakti Vandan Adhiniyam reserves what share of Lok Sabha seats for women?', ['One fourth', 'One third', 'One half', 'One fifth'], 1, 'One third of seats in the Lok Sabha and state assemblies.'],
    ['Which law replaced the Indian Penal Code from 1 July 2024?', ['Bharatiya Nyaya Sanhita', 'Bharatiya Sakshya Adhiniyam', 'Bharatiya Nagarik Suraksha Sanhita', 'Nyaya Samhita Act'], 0, 'The BNSS replaced the CrPC and the BSA replaced the Evidence Act.'],
    ['COP28, the 2023 UN climate conference, was held in:', ['Egypt', 'United Kingdom', 'UAE', 'Azerbaijan'], 2, 'It was held in Dubai.'],
    ['Operation Kaveri (2023) evacuated Indian nationals from:', ['Ukraine', 'Sudan', 'Israel', 'Afghanistan'], 1, 'Indians were evacuated during fighting in Sudan.'],
    ['Which country won the ICC Men’s T20 World Cup in 2024?', ['Australia', 'South Africa', 'England', 'India'], 3, 'India beat South Africa in the final in Barbados.'],
    ['India’s new Parliament building was inaugurated in:', ['2021', '2022', '2023', '2024'], 2, 'It was inaugurated on 28 May 2023.'],
    ['At the Paris 2024 Olympics, Neeraj Chopra won which medal in javelin?', ['Gold', 'Silver', 'Bronze', 'None'], 1, 'He won silver after his Tokyo 2020 gold.'],
  ],
  polity: [
    ['Article 21 of the Constitution protects:', ['freedom of speech', 'life and personal liberty', 'equality before law', 'right to property'], 1, 'No person shall be deprived of life or personal liberty except by procedure established by law.'],
    ['The Constitution of India came into force on:', ['15 August 1947', '26 November 1949', '26 January 1950', '2 October 1950'], 2, 'It was adopted on 26 November 1949 and came into force on 26 January 1950.'],
    ['Fundamental Duties were added by which amendment?', ['24th', '42nd', '44th', '73rd'], 1, 'The 42nd Amendment (1976) added Article 51A.'],
    ['The Governor of a state is appointed by the:', ['Chief Minister', 'Prime Minister', 'President', 'Chief Justice'], 2, 'Article 155: the President appoints the Governor.'],
    ['The minimum age to become a member of the Lok Sabha is:', ['18', '21', '25', '30'], 2, 'Article 84: 25 years for the Lok Sabha, 30 for the Rajya Sabha.'],
    ['The Rajya Sabha:', ['is dissolved every 5 years', 'is never dissolved', 'is dissolved with the Lok Sabha', 'is dissolved every 6 years'], 1, 'It is a permanent body; a third of its members retire every two years.'],
    ['A Money Bill can be introduced only in the:', ['Rajya Sabha', 'Lok Sabha', 'either House', 'joint sitting'], 1, 'Article 109: Money Bills originate in the Lok Sabha.'],
    ['The Reserve Bank of India was established in:', ['1935', '1947', '1949', '1969'], 0, 'It began on 1 April 1935 and was nationalised in 1949.'],
    ['GST came into force in India on:', ['1 April 2016', '1 July 2017', '1 January 2018', '1 April 2017'], 1, 'Brought in by the 101st Amendment.'],
    ['The repo rate is the rate at which:', ['banks lend to the public', 'the RBI lends to commercial banks', 'banks lend to each other', 'the government borrows abroad'], 1, 'The RBI lends short-term funds to banks against securities.'],
    ['Which writ literally means “to have the body”?', ['Mandamus', 'Certiorari', 'Habeas Corpus', 'Quo Warranto'], 2, 'It protects against unlawful detention.'],
    ['NITI Aayog replaced the:', ['Finance Commission', 'Planning Commission', 'National Development Council', 'Inter-State Council'], 1, 'NITI Aayog was set up on 1 January 2015.'],
  ],
  history: [
    ['Which Harappan site had a dockyard?', ['Kalibangan', 'Lothal', 'Banawali', 'Rakhigarhi'], 1, 'Lothal in Gujarat had a dockyard used for trade.'],
    ['Who fought the Kalinga war around 261 BCE?', ['Chandragupta Maurya', 'Bindusara', 'Ashoka', 'Samudragupta'], 2, 'The bloodshed at Kalinga turned Ashoka to dhamma.'],
    ['The Battle of Plassey was fought in:', ['1757', '1764', '1739', '1857'], 0, 'Robert Clive defeated Siraj-ud-Daulah.'],
    ['At the First Battle of Panipat (1526), Babur defeated:', ['Rana Sanga', 'Ibrahim Lodi', 'Hemu', 'Sher Shah'], 1, 'The victory founded Mughal rule in India.'],
    ['Who is credited with founding the Indian National Congress in 1885?', ['A. O. Hume', 'Dadabhai Naoroji', 'W. C. Bonnerjee', 'Surendranath Banerjee'], 0, 'W. C. Bonnerjee presided over its first session.'],
    ['The Jallianwala Bagh massacre took place in:', ['1915', '1919', '1922', '1930'], 1, 'On 13 April 1919, in Amritsar.'],
    ['The Dandi March began on:', ['26 January 1930', '12 March 1930', '6 April 1930', '8 August 1942'], 1, 'Gandhi broke the salt law at Dandi on 6 April 1930.'],
    ['The Quit India Movement was launched in:', ['1930', '1940', '1942', '1946'], 2, 'On 8 August 1942, in Bombay.'],
    ['The Buland Darwaza at Fatehpur Sikri was built by:', ['Babur', 'Akbar', 'Jahangir', 'Shah Jahan'], 1, 'Akbar built it to mark his Gujarat campaign.'],
    ['The Arthashastra is attributed to:', ['Kalidasa', 'Banabhatta', 'Kautilya', 'Megasthenes'], 2, 'Kautilya (Chanakya) wrote on statecraft and economy.'],
    ['Bengal was partitioned in 1905 under Viceroy:', ['Lord Ripon', 'Lord Curzon', 'Lord Minto', 'Lord Dalhousie'], 1, 'The partition was annulled in 1911.'],
    ['Who gave the call “Do or Die”?', ['Subhas Chandra Bose', 'Bhagat Singh', 'Mahatma Gandhi', 'Bal Gangadhar Tilak'], 2, 'Gandhi gave it at the launch of the Quit India Movement.'],
  ],
  geography: [
    ['India’s largest state by area is:', ['Madhya Pradesh', 'Maharashtra', 'Rajasthan', 'Uttar Pradesh'], 2, 'Rajasthan covers about 3.42 lakh km².'],
    ['The Tropic of Cancer does NOT pass through:', ['Gujarat', 'Mizoram', 'Odisha', 'Tripura'], 2, 'It crosses eight states; Odisha is not one of them.'],
    ['The Palk Strait separates India from:', ['Maldives', 'Sri Lanka', 'Myanmar', 'Bangladesh'], 1, 'It lies between Tamil Nadu and northern Sri Lanka.'],
    ['The highest peak lying wholly in India is:', ['Nanda Devi', 'Kangchenjunga', 'Kamet', 'Saltoro Kangri'], 1, 'Kangchenjunga (8,586 m) is on the India–Nepal border, in Sikkim.'],
    ['Black (regur) soil is best suited to growing:', ['tea', 'cotton', 'rice', 'coffee'], 1, 'It holds moisture well, ideal for cotton.'],
    ['The largest ocean is the:', ['Atlantic', 'Indian', 'Arctic', 'Pacific'], 3, 'The Pacific covers about a third of Earth’s surface.'],
    ['The Siachen Glacier lies in the:', ['Zanskar range', 'Karakoram range', 'Pir Panjal range', 'Ladakh range'], 1, 'It is one of the longest glaciers outside the polar regions.'],
    ['Which river is called the Dakshin Ganga?', ['Krishna', 'Kaveri', 'Godavari', 'Mahanadi'], 2, 'The Godavari is the longest river in peninsular India.'],
    ['The Equator does NOT pass through:', ['Africa', 'South America', 'Asia', 'Europe'], 3, 'It crosses Indonesia in Asia, but no part of Europe.'],
    ['The shortest day in the Northern Hemisphere falls around:', ['21 March', '21 June', '23 September', '22 December'], 3, 'The winter solstice, when the Sun is over the Tropic of Capricorn.'],
    ['Loktak Lake is in:', ['Assam', 'Manipur', 'Meghalaya', 'Tripura'], 1, 'Known for its floating phumdis.'],
    ['The longest river in the world is the:', ['Amazon', 'Nile', 'Yangtze', 'Mississippi'], 1, 'The Nile is usually measured at about 6,650 km.'],
  ],
};

const YEARS = [2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014];

export const QUESTIONS: Question[] = (Object.keys(BANK) as SubjectId[]).flatMap((subject, si) =>
  BANK[subject].map(([q, o, a, e], i) => ({
    id: `${subject}-${i + 1}`,
    subject,
    year: YEARS[(i + si * 5) % YEARS.length],
    q, o, a, e,
    access: i < 6 ? 'free' : 'enrolled',
  })),
);

export const questionById = (id: string) => QUESTIONS.find((x) => x.id === id);
export const PYQ_YEARS = [...new Set(QUESTIONS.map((x) => x.year))].sort((a, b) => b - a);

export function shuffle<T>(arr: T[], seed = Math.random() * 1e9): T[] {
  const a = [...arr];
  let s = Math.floor(seed) || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
