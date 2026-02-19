export type Category = 'Feeding' | 'Care' | 'Complications' | 'FAQ';

export interface Module {
  id: string;
  title: string;
  summary: string;
  category: Category;
  imageUrl: string;
  featured: boolean;
  content: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const categories: Category[] = ['Feeding', 'Care', 'Complications', 'FAQ'];

export const modules: Module[] = [
  {
    id: '1',
    title: 'Introduction to Gastrostomy Tubes',
    summary: 'Learn the basics of G-tubes: what they are, why children need them, and the different types available.',
    category: 'Care',
    imageUrl: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=600&h=400&fit=crop',
    featured: true,
    content: `A gastrostomy tube (G-tube) is a tube inserted through the abdomen that delivers nutrition directly to the stomach. It is used for children who cannot take enough food by mouth to grow and thrive.\n\nWhy might a child need a G-tube?\n\n• Difficulty swallowing (dysphagia)\n• Neurological conditions affecting feeding\n• Congenital abnormalities of the mouth, throat, or esophagus\n• Failure to thrive despite oral feeding attempts\n• Need for long-term nutritional support\n\nTypes of G-tubes:\n\n1. PEG tube (Percutaneous Endoscopic Gastrostomy): Placed using an endoscope, this is the most common initial tube.\n\n2. Low-profile button (MIC-KEY or AMT Mini ONE): A shorter tube that sits flush against the skin, often used as a replacement after the initial tract heals.\n\n3. GJ-tube (Gastrojejunal): Extends through the stomach into the small intestine, used for children with severe reflux.\n\nThe type of tube your child has will determine the specific care and feeding procedures you need to follow.`,
  },
  {
    id: '2',
    title: 'Daily G-tube Site Care',
    summary: 'Step-by-step guide for cleaning and maintaining the stoma site to prevent infection.',
    category: 'Care',
    imageUrl: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&h=400&fit=crop',
    featured: true,
    content: `Proper daily care of the G-tube site (stoma) is essential to prevent infection and skin breakdown.\n\nDaily Cleaning Routine:\n\n1. Wash your hands thoroughly with soap and water.\n2. Gently lift the tube and clean around the stoma with warm water and mild soap.\n3. Use a clean gauze pad or soft cloth — wipe in a circular motion away from the stoma.\n4. Rinse well and pat dry with a clean towel.\n5. Rotate the tube 360° once daily (unless instructed otherwise).\n\nWhat to Watch For:\n\n• Redness, swelling, or warmth around the site\n• Drainage that is green, yellow, or foul-smelling\n• Granulation tissue (raised, moist, red tissue)\n• Pain or tenderness at the site\n• Tube migration (tube moving in or out)\n\nImportant Tips:\n\n• Do NOT use hydrogen peroxide or alcohol on the stoma unless directed by your healthcare team.\n• Keep the external bumper about 1-2mm from the skin — not too tight.\n• Allow the site to air dry after cleaning.\n• Once healed, your child can bathe normally — just clean the site afterward.`,
  },
  {
    id: '3',
    title: 'Bolus Feeding Guide',
    summary: 'How to safely administer bolus feeds through a G-tube using a syringe.',
    category: 'Feeding',
    imageUrl: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&h=400&fit=crop',
    featured: true,
    content: `Bolus feeding delivers a set amount of formula over a short period, mimicking a regular meal schedule.\n\nEquipment Needed:\n\n• 60ml catheter-tip syringe\n• Prescribed formula at room temperature\n• Water for flushing\n• Clean towel\n\nStep-by-Step Bolus Feeding:\n\n1. Wash hands thoroughly.\n2. Position child upright (at least 30-45° angle).\n3. Check tube placement by aspirating a small amount of stomach contents.\n4. Connect the syringe (without plunger) to the G-tube.\n5. Pour formula into the syringe barrel.\n6. Allow formula to flow by gravity — raise or lower the syringe to control speed.\n7. Add more formula as needed until the prescribed amount is given.\n8. Flush with the recommended amount of water (usually 15-30ml).\n9. Clamp the tube before disconnecting.\n10. Keep child upright for 30-60 minutes after feeding.\n\nTips for Success:\n\n• If the child shows signs of nausea or discomfort, slow the feeding.\n• Never force formula through the tube with the plunger.\n• Typical bolus feeds take 15-30 minutes.\n• Feed at consistent times to establish a routine.`,
  },
  {
    id: '4',
    title: 'Continuous & Pump Feeding',
    summary: 'Understanding continuous feeds: setting up the pump, rates, and overnight feeding.',
    category: 'Feeding',
    imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=400&fit=crop',
    featured: false,
    content: `Continuous feeding uses a pump to deliver formula slowly over several hours, often used for children who cannot tolerate bolus feeds.\n\nWhen is continuous feeding used?\n\n• Children with severe reflux\n• Those who do not tolerate larger volumes at once\n• Overnight feeds to supplement daytime oral feeding\n• During the transition from IV nutrition\n\nSetting Up the Pump:\n\n1. Wash hands and gather supplies.\n2. Fill the feeding bag with prescribed formula.\n3. Prime the tubing (run formula through to remove air).\n4. Set the pump rate as prescribed by your healthcare team.\n5. Connect to the G-tube extension set.\n6. Start the pump.\n\nImportant Considerations:\n\n• Hang time: Formula should not hang for more than 4-8 hours (check manufacturer guidelines).\n• Flush the tube every 4 hours during continuous feeds.\n• Check residuals as directed by your healthcare team.\n• Keep the child positioned at 30-45° during feeding.\n\nTroubleshooting Pump Alarms:\n\n• Check for kinks in the tubing\n• Ensure the bag is not empty\n• Verify the tubing is loaded correctly in the pump\n• Check for clogs in the tube`,
  },
  {
    id: '5',
    title: 'Recognizing Complications',
    summary: 'Signs and symptoms of common G-tube complications and when to seek medical help.',
    category: 'Complications',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop',
    featured: false,
    content: `Knowing the signs of complications can help you act quickly and prevent serious problems.\n\nCommon Complications:\n\n1. Infection\n• Redness, warmth, swelling around stoma\n• Pus or foul-smelling drainage\n• Fever\n• Action: Contact your healthcare team promptly.\n\n2. Granulation Tissue\n• Raised, moist, red or pink tissue around the stoma\n• May bleed easily\n• Action: Your doctor may apply silver nitrate or prescribe steroid cream.\n\n3. Tube Dislodgement\n• Tube falls out partially or completely\n• Action: This is urgent! The stoma can close within hours.\n  - If trained, insert a replacement tube or Foley catheter.\n  - Go to the emergency department if unable to replace.\n\n4. Blocked Tube\n• Formula won't flow through\n• Action: Try flushing with warm water. Never use a wire or sharp object.\n\n5. Leaking Around the Stoma\n• Formula or gastric fluid leaks around the tube\n• Can cause skin irritation\n• Action: Check tube position, ensure balloon is inflated properly.\n\nWhen to Call 911:\n• Difficulty breathing\n• Severe bleeding from the stoma\n• Signs of peritonitis (severe abdominal pain, rigid abdomen, fever)`,
  },
  {
    id: '6',
    title: 'Medication Administration',
    summary: 'How to safely give medications through a gastrostomy tube.',
    category: 'Care',
    imageUrl: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&h=400&fit=crop',
    featured: false,
    content: `Many children with G-tubes also receive medications through their tube. Proper technique prevents tube clogs and ensures medication effectiveness.\n\nGeneral Guidelines:\n\n• Always use liquid medication forms when available.\n• Crush tablets to a fine powder and dissolve in warm water (check with pharmacist first — some medications should NOT be crushed).\n• Never mix medications together.\n• Never mix medications with formula.\n\nStep-by-Step:\n\n1. Wash hands.\n2. Flush the tube with 5-15ml of water.\n3. Draw up the medication in a syringe.\n4. Slowly push the medication through the tube.\n5. Flush with 5-10ml of water between each medication.\n6. After the last medication, flush with 15-30ml of water.\n\nMedications that should NOT be crushed:\n\n• Enteric-coated tablets\n• Extended-release or sustained-release formulations\n• Sublingual tablets\n\nAlways check with your pharmacist before crushing any medication. Many medications are available in liquid, dissolvable, or patch forms that may be better alternatives.`,
  },
  {
    id: '7',
    title: 'Emergency Preparedness',
    summary: 'What to do if the tube falls out, gets clogged, or other emergencies arise.',
    category: 'Complications',
    imageUrl: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=600&h=400&fit=crop',
    featured: false,
    content: `Being prepared for emergencies gives you confidence and helps keep your child safe.\n\nEmergency Kit — Always Have Ready:\n\n• Replacement tube (same size)\n• Water-soluble lubricant\n• Catheter-tip syringe\n• Tape\n• Your healthcare team's emergency contact numbers\n• Written instructions for tube replacement\n\nIf the Tube Falls Out:\n\n1. Stay calm. The stoma begins to close quickly (within 1-2 hours).\n2. Clean the stoma area.\n3. Lubricate the replacement tube.\n4. Gently insert the tube into the stoma.\n5. Confirm placement by aspirating stomach contents or as trained.\n6. Secure the tube and contact your healthcare team.\n7. If you cannot replace the tube, go to the ER immediately.\n\nIf the Tube is Clogged:\n\n1. Try flushing with warm water using a push-pull technique.\n2. Let warm water sit in the tube for 15-30 minutes, then try again.\n3. Try a carbonated beverage (like cola) — some teams recommend this.\n4. Contact your healthcare team if the clog persists.\n\nNEVER use wires, guidewires, or sharp objects to unclog a tube.`,
  },
  {
    id: '8',
    title: 'Frequently Asked Questions',
    summary: 'Common questions from parents about living with a G-tube.',
    category: 'FAQ',
    imageUrl: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&h=400&fit=crop',
    featured: false,
    content: `Can my child swim with a G-tube?\nYes! Once the stoma is fully healed (usually 6-8 weeks after placement), most children can swim. Cover the site with a waterproof dressing if desired, and clean the site after swimming.\n\nCan my child still eat by mouth?\nAbsolutely. Many children with G-tubes also eat orally. The G-tube provides supplemental nutrition. Oral feeding therapy can help develop or maintain eating skills.\n\nHow do I travel with a G-tube?\n• Pack extra supplies (formula, syringes, replacement tube)\n• Bring a letter from your doctor explaining the medical equipment\n• Keep supplies in carry-on luggage when flying\n• Research nearby hospitals at your destination\n\nWill my child always need a G-tube?\nIt depends on the underlying condition. Many children eventually transition to full oral feeding, and the tube can be removed. The stoma typically closes on its own within days to weeks.\n\nHow do I explain the G-tube to others?\nKeep it simple: "This is how my child gets their nutrition. It's like a special straw to their tummy." Encourage your child to explain it in their own words when they're ready.\n\nCan my child play sports?\nMost activities are fine. Use a protective cover or wrap over the tube site during contact sports. Discuss specific activities with your healthcare team.`,
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: '1',
    question: 'How should you position a child during and after a bolus feed?',
    options: [
      'Lying flat on their back',
      'Upright at 30-45 degrees',
      'On their left side',
      'Position does not matter',
    ],
    correctIndex: 1,
    explanation: 'Children should be positioned upright at 30-45 degrees during and for 30-60 minutes after feeding to prevent reflux and aspiration.',
  },
  {
    id: '2',
    question: 'What should you do if a G-tube falls out?',
    options: [
      'Wait until the next clinic appointment',
      'Cover the stoma and wait 24 hours',
      'Replace the tube promptly or go to the ER',
      'Apply a bandage and give oral feeds instead',
    ],
    correctIndex: 2,
    explanation: 'A stoma can begin to close within 1-2 hours. The tube should be replaced promptly by a trained caregiver, or the child should be taken to the ER immediately.',
  },
  {
    id: '3',
    question: 'What solution should you use to clean the G-tube stoma site daily?',
    options: [
      'Hydrogen peroxide',
      'Rubbing alcohol',
      'Warm water and mild soap',
      'Iodine solution',
    ],
    correctIndex: 2,
    explanation: 'The stoma site should be cleaned with warm water and mild soap. Hydrogen peroxide and alcohol can irritate the skin and delay healing.',
  },
  {
    id: '4',
    question: 'How long can formula hang at room temperature during continuous feeding?',
    options: [
      '1-2 hours',
      '4-8 hours (per manufacturer guidelines)',
      '24 hours',
      'Indefinitely if the bag is sealed',
    ],
    correctIndex: 1,
    explanation: 'Formula should not hang for more than 4-8 hours at room temperature to prevent bacterial growth. Always follow the manufacturer\'s guidelines.',
  },
  {
    id: '5',
    question: 'What should you NEVER use to unclog a blocked G-tube?',
    options: [
      'Warm water',
      'A wire or sharp object',
      'A push-pull syringe technique',
      'Carbonated beverage',
    ],
    correctIndex: 1,
    explanation: 'Never use wires, guidewires, or sharp objects to unclog a tube as they can puncture the tube or injure the child. Use warm water flush techniques or contact your healthcare team.',
  },
];
