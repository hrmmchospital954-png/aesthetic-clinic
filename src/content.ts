import planning from "./assets/pexels/13060605.webp";
import woman from "./assets/1526510747491-58f928ec870f.webp";
import man from "./assets/1506794778202-cad84cf45f1d.webp";
export { man };
export const contact = {
  number: import.meta.env.PUBLIC_WHATSAPP || "923125242695",
  email: import.meta.env.PUBLIC_EMAIL || "hello@genome.example",
  address:
    import.meta.env.PUBLIC_ADDRESS || "12 Garden Avenue, Suite 4, Lahore",
};
export const pages = {
  about: [
    "About GENOME",
    "Center for Aesthetics & Hair Restoration",
    "What would you like to change? Just as important, what do you want to keep? Those two questions are at the heart of GENOME.",
  ],
  aesthetics: [
    "Aesthetics",
    "Aesthetic treatments",
    "Start with the details you notice in the mirror. Explore questions about skin texture, tone and unwanted hair before choosing a treatment.",
  ],
  hair: [
    "Hair Restoration",
    "Hair restoration & transplant",
    "A change at the temples. A wider part. A hairline you remember differently. Start with what you’ve noticed and how long it’s been changing.",
  ],
  gallery: [
    "Before & After",
    "Before & after",
    "Compare clinical photographs of the hairline before transplantation and after graft placement. These images show the procedure, not final growth.",
  ],
  contact: [
    "Contact",
    "Book a consultation",
    "Choose a service and suggest a time. We’ll confirm availability on WhatsApp.",
  ],
} as const;
export type Section = keyof typeof pages;
export const treatments = [
  {
    slug: "chemical-peels",
    group: "aesthetics",
    title: "Chemical peels",
    intro:
      "If uneven tone or texture brought you here, ask which type of peel, if any, fits your skin and your schedule.",
    topics: [
      "How is the depth of a peel selected for my skin?",
      "What changes in skin colour should I discuss with you?",
      "What should I plan for during recovery and before returning to my usual routine?",
    ],
  },
  {
    slug: "laser-hair-removal",
    group: "aesthetics",
    title: "Laser hair removal",
    intro:
      "Start with the area you have in mind. Your hair colour, skin tone and past experience with hair removal are useful points for discussion.",
    topics: [
      "Which device would you consider for my hair and skin?",
      "Would you recommend a test patch first?",
      "How are sessions spaced and what does the full course cost?",
    ],
  },
  {
    slug: "hair-loss-assessment",
    group: "hair",
    title: "Hair loss assessment",
    intro:
      "Bring a timeline in your own words. A few dated photos can help you describe changes that are hard to see from one day to the next.",
    topics: [
      "What might explain the pattern I’ve noticed?",
      "What examinations or tests would help clarify the cause?",
      "How can I compare the available non-surgical options?",
    ],
  },
  {
    slug: "hair-transplant",
    group: "hair",
    title: "Hair transplantation",
    intro:
      "A transplant moves hair from a donor area to a thinning area. A useful consultation covers the donor area as carefully as the proposed hairline.",
    topics: [
      "Am I a candidate for surgery, and what alternatives should I consider?",
      "Who plans the hairline, removes grafts and places them?",
      "What are the risks of scarring, and how would future hair loss affect the plan?",
    ],
    source:
      "https://www.nhs.uk/tests-and-treatments/cosmetic-procedures/cosmetic-surgery/hair-transplant/",
  },
] as const;
export const articles = [
  {
    slug: "first-visit",
    group: "contact",
    title: "Three notes to bring to your first consultation",
    image: planning,
    paragraphs: [
      "Start with a moment. Perhaps you noticed your parting in a photograph, or you found yourself changing the way you wear your hair. Write down what caught your attention and when. Ordinary language works well.",
      "Next, name a detail that feels distinctly yours. It could be the curve of your hairline or the freckles across your nose. Saying what you would like to preserve gives the conversation a useful boundary.",
      "Finally, look at your calendar. If you have travel, a wedding or a busy season ahead, bring those dates. Ask how appointments and recovery would fit, including the option of waiting.",
    ],
  },
  {
    slug: "reading-portraits",
    group: "gallery",
    title: "What the light changes in a portrait",
    image: woman,
    paragraphs: [
      "Stand by a window and turn your face slowly. Light from the side draws a fine shadow beneath each contour. Face the window directly and many of those shadows disappear.",
      "When studying a pair of photographs, look first at the reflections in the eyes. Do they come from the same direction? Compare the tilt of the chin, the distance from the camera and the position of the hair.",
      "Ask when the photographs were taken and whether anything else changed between them. A photograph records one moment for one person. It cannot tell you exactly how you will look.",
    ],
  },
  {
    slug: "hairline",
    group: "hair",
    title: "A hairline in your own words",
    image: man,
    paragraphs: [
      "Choose two photographs from different years. Look at where the hair meets each temple and how you styled it at the time. Which detail do you recognise as yours?",
      "You might prefer the slight asymmetry of an earlier hairline or simply want to wear your hair swept back. Bring that preference to the consultation alongside the photographs.",
      "Ask the clinician to explain the limits of any proposed design and how it might look if the hair around it changes. Take time to consider the answer before committing.",
    ],
  },
];
export const questions = [
  [
    "Where should I begin?",
    "Choose skin, hair or “Not sure yet” on the consultation page. A short description of what you want to discuss is enough. Keep medical information for a private clinical conversation.",
  ],
  [
    "Can I ask about more than one treatment?",
    "Yes. Use the consultation request to mention both areas and ask how much time to allow. Confirm which services are available before travelling.",
  ],
  [
    "What will treatment cost?",
    "Request a written estimate that separates the consultation, treatment sessions, aftercare and follow-up visits. Ask which costs could change.",
  ],
  [
    "How do I know who will treat me?",
    "Ask for the practitioner’s full name, professional registration and experience with the procedure. Confirm who will handle each part of your care.",
  ],
  [
    "Can I request a specific appointment time?",
    "Choose a date and an hourly slot from 2 PM to 6 PM Pakistan time. The clinic will confirm availability on WhatsApp.",
  ],
  [
    "Is my appointment confirmed when I send a message?",
    "A message is a request. Wait for a reply confirming the date, time and location before you travel.",
  ],
];
export const stories: { quote: string; credit: string }[] = [];
