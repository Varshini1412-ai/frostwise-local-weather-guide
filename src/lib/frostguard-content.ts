import type { Lang, Level, PersonaId } from "./frostguard";

export type Tier = "severe" | "mild";
export const tierFor = (score: number): Tier => (score >= 55 ? "severe" : "mild");

export const PERSONAS: { id: PersonaId; label: string; hint: string }[] = [
  { id: "farmer", label: "Farmer", hint: "Crops & cattle" },
  { id: "driver", label: "Driver", hint: "Roads & highways" },
  { id: "elderly", label: "Elderly", hint: "Health & BP" },
  { id: "student", label: "Student", hint: "School travel" },
  { id: "parent", label: "Parent", hint: "Child safety" },
];

export const LANGUAGES: { id: Lang; label: string; native: string; speech: string }[] = [
  { id: "te", label: "Telugu", native: "తెలుగు", speech: "te-IN" },
  { id: "hi", label: "Hindi", native: "हिन्दी", speech: "hi-IN" },
  { id: "en", label: "English", native: "English", speech: "en-IN" },
];

export const WINDOW_LABEL: Record<PersonaId, string> = {
  farmer: "Your Safe Window for Field Work",
  driver: "Your Safe Window to Travel",
  elderly: "Your Safe Window for a Morning Walk",
  student: "Your Safe Window to Travel to School",
  parent: "Your Safe Window to Take Children Out",
};

interface Advice {
  title: string;
  risks: [string, string, string];
  actions: [string, string, string];
}

export const ADVICE: Record<PersonaId, Record<Tier, Advice>> = {
  farmer: {
    severe: {
      title: "Frost warning for your crops tonight",
      risks: [
        "Frost can burn the leaves of potato, mustard, tomato and young wheat tonight.",
        "Nursery beds and small plants can die if the ground gets close to zero degrees.",
        "Thick fog keeps leaves wet for hours, which invites blight and fungus.",
      ],
      actions: [
        "Give a light irrigation this evening. Wet soil holds heat and protects the roots.",
        "Cover nursery beds and vegetables with straw, old sarees or plastic sheets before sunset.",
        "After midnight, make light smoke from dry waste on the windy side of the field to keep frost away.",
      ],
    },
    mild: {
      title: "Cool nights, but your crops are safe",
      risks: [
        "Cool nights slow the growth of vegetables and flowering crops.",
        "Morning dew stays longer on the leaves, so fungus can start.",
        "Cattle and newborn calves feel the chill in open sheds.",
      ],
      actions: [
        "Water your crops in the morning instead of late evening.",
        "Check leaves for spots and spray only if you actually see fungus.",
        "Hang gunny bags on the open sides of the cattle shed at night.",
      ],
    },
  },
  driver: {
    severe: {
      title: "Dense fog on roads and highways",
      risks: [
        "Before sunrise you may not see more than a few metres ahead on the highway.",
        "Parked trucks and broken-down vehicles are almost invisible in this fog.",
        "Cold, wet roads make your vehicle take twice as long to stop.",
      ],
      actions: [
        "Delay your trip until the safe window if you can.",
        "Use low beam and fog lamps. High beam bounces back from fog and blinds you.",
        "Keep a 4-second gap, stay in your lane and do not overtake.",
      ],
    },
    mild: {
      title: "Light morning mist on open roads",
      risks: [
        "Light mist near lakes, fields and flyovers in the early morning.",
        "The windscreen fogs up quickly when you start a cold vehicle.",
        "Bike and scooter riders lose grip when fingers are cold and stiff.",
      ],
      actions: [
        "Clean the windscreen and mirrors before you start.",
        "Slow down near open stretches and water bodies.",
        "Wear gloves and a jacket if you ride a two-wheeler.",
      ],
    },
  },
  elderly: {
    severe: {
      title: "Cold wave: take care of your heart and BP",
      risks: [
        "Cold tightens the blood vessels, so BP can shoot up in the early morning.",
        "The chance of heart attack and stroke is highest between 4 AM and 8 AM.",
        "Cold, foggy air can bring on asthma, cough and joint pain.",
      ],
      actions: [
        "Skip the early morning walk. Go out only in the safe window.",
        "Wear layers, a cap and socks, and take your BP medicines on time.",
        "Drink warm water and keep a family member's number on speed dial.",
      ],
    },
    mild: {
      title: "A mild chill in the morning",
      risks: [
        "Even a mild chill can raise BP a little just after waking up.",
        "Joints feel stiff on cool mornings.",
        "Dry, cool air can irritate the throat.",
      ],
      actions: [
        "Walk after sunrise and wear a light sweater.",
        "Do gentle stretches at home before stepping out.",
        "Sip warm water through the day.",
      ],
    },
  },
  student: {
    severe: {
      title: "Foggy, freezing morning on the way to school",
      risks: [
        "In dense fog, drivers cannot see children walking or cycling near the road.",
        "School buses and autos may run late or drive with very poor visibility.",
        "Standing in cold wind at the bus stop can give you cold and fever.",
      ],
      actions: [
        "Check if your school has changed timings, and leave only when you can see the road clearly.",
        "Wear a bright jacket or put a reflective strip on your school bag.",
        "Cover your ears, nose and hands, and walk on the footpath facing traffic.",
      ],
    },
    mild: {
      title: "Cool and a little misty before school",
      risks: [
        "Early mornings are cool and a little misty.",
        "Cyclists are harder to notice in low morning light.",
        "Cold air on an empty stomach can make you feel weak.",
      ],
      actions: [
        "Carry a sweater in your bag, even if the afternoon is warm.",
        "Switch on your cycle light or wear something bright.",
        "Eat a warm breakfast before you leave.",
      ],
    },
  },
  parent: {
    severe: {
      title: "This cold is hard on small children",
      risks: [
        "Small children lose body heat much faster than adults.",
        "Cold, foggy air can cause wheezing, cough and pneumonia in children under five.",
        "Poor visibility makes the school drop and pick-up unsafe.",
      ],
      actions: [
        "Dress children in three layers with a cap, socks and mittens.",
        "Keep babies indoors until the safe window and avoid early morning baths.",
        "If you must drive them, go slow with headlights on and hold their hand near the road.",
      ],
    },
    mild: {
      title: "Cool mornings: a little extra care for kids",
      risks: [
        "Cool mornings can bring runny noses and mild cough.",
        "Children often kick off their blankets at night.",
        "Moving between warm rooms and cool air outside can upset small children.",
      ],
      actions: [
        "Send a light sweater with your child to school.",
        "Check on children once at night and cover them again.",
        "Give warm milk or soup in the evening.",
      ],
    },
  },
};

const LEVEL_LINE: Record<Lang, Record<Level, string>> = {
  en: {
    danger: "Red alert in {city}! Winter risk is {score} out of 100.",
    high: "Orange alert in {city}. Winter risk is {score} out of 100.",
    moderate: "Yellow alert in {city}. Winter risk is {score} out of 100.",
    safe: "Good news! {city} is safe today. Winter risk is only {score} out of 100.",
  },
  hi: {
    danger: "{city} में रेड अलर्ट! सर्दी का खतरा 100 में से {score} है।",
    high: "{city} में ऑरेंज अलर्ट। सर्दी का खतरा 100 में से {score} है।",
    moderate: "{city} में येलो अलर्ट। सर्दी का खतरा 100 में से {score} है।",
    safe: "अच्छी खबर! आज {city} सुरक्षित है। सर्दी का खतरा 100 में से सिर्फ {score} है।",
  },
  te: {
    danger: "{city}లో రెడ్ అలర్ట్! చలి ప్రమాదం 100కి {score}.",
    high: "{city}లో ఆరెంజ్ అలర్ట్. చలి ప్రమాదం 100కి {score}.",
    moderate: "{city}లో ఎల్లో అలర్ట్. చలి ప్రమాదం 100కి {score}.",
    safe: "శుభవార్త! ఈ రోజు {city} సురక్షితంగా ఉంది. చలి ప్రమాదం 100కి {score} మాత్రమే.",
  },
};

const PERSONA_LINE: Record<Lang, Record<PersonaId, Record<Tier, string>>> = {
  en: {
    farmer: {
      severe: "Farmer friend, frost can damage your crops tonight. Water the field lightly this evening and cover the young plants.",
      mild: "Farmer friend, nights are cool but your crops are safe. Water in the morning and watch for spots on the leaves.",
    },
    driver: {
      severe: "Driver friend, there is thick fog on the roads. Use low beam, drive slowly and do not overtake.",
      mild: "Driver friend, there is light morning mist. Clean your windscreen and slow down on open roads.",
    },
    elderly: {
      severe: "Dear elder, the cold can raise your blood pressure this morning. Stay warm, take your medicines on time and skip the early walk.",
      mild: "Dear elder, the morning is a little cool. Wear a light sweater and walk after sunrise.",
    },
    student: {
      severe: "Dear student, fog makes the road to school risky. Wear something bright, cover your ears and hands, and walk carefully.",
      mild: "Dear student, the morning is cool. Carry a sweater and eat a warm breakfast before school.",
    },
    parent: {
      severe: "Dear parent, this cold is hard on small children. Dress them in three layers and keep babies indoors in the early morning.",
      mild: "Dear parent, mornings are cool. Send a light sweater with your child and cover them at night.",
    },
  },
  hi: {
    farmer: {
      severe: "किसान भाई, आज रात पाला आपकी फसल को नुकसान पहुँचा सकता है। शाम को हल्की सिंचाई करें और छोटे पौधों को ढक दें।",
      mild: "किसान भाई, रातें ठंडी हैं पर आपकी फसल सुरक्षित है। सुबह सिंचाई करें और पत्तों पर धब्बे देखते रहें।",
    },
    driver: {
      severe: "ड्राइवर भाई, सड़कों पर घना कोहरा है। लो बीम जलाएँ, धीरे चलें और ओवरटेक न करें।",
      mild: "ड्राइवर भाई, सुबह हल्की धुंध है। शीशा साफ़ रखें और खुली सड़क पर धीरे चलें।",
    },
    elderly: {
      severe: "आदरणीय बुज़ुर्ग, आज सुबह की ठंड से ब्लड प्रेशर बढ़ सकता है। गरम कपड़े पहनें, दवा समय पर लें और सुबह की सैर टाल दें।",
      mild: "आदरणीय बुज़ुर्ग, सुबह थोड़ी ठंडी है। हल्का स्वेटर पहनें और धूप निकलने के बाद टहलें।",
    },
    student: {
      severe: "प्यारे विद्यार्थी, कोहरे से स्कूल का रास्ता जोखिम भरा है। चमकीले कपड़े पहनें, कान और हाथ ढकें और संभलकर चलें।",
      mild: "प्यारे विद्यार्थी, सुबह ठंडी है। स्वेटर साथ रखें और गरम नाश्ता करके स्कूल जाएँ।",
    },
    parent: {
      severe: "प्रिय अभिभावक, यह ठंड छोटे बच्चों के लिए भारी है। उन्हें तीन परत कपड़े पहनाएँ और सुबह-सुबह शिशुओं को घर के अंदर रखें।",
      mild: "प्रिय अभिभावक, सुबह ठंडी है। बच्चे को हल्का स्वेटर दें और रात में ओढ़ाकर रखें।",
    },
  },
  te: {
    farmer: {
      severe: "రైతు మిత్రమా, ఈ రాత్రి మంచు మీ పంటను దెబ్బతీయవచ్చు. సాయంత్రం తేలికగా నీరు పెట్టండి, చిన్న మొక్కలను కప్పండి.",
      mild: "రైతు మిత్రమా, రాత్రులు చల్లగా ఉన్నా మీ పంట సురక్షితం. ఉదయం నీరు పెట్టండి, ఆకులపై మచ్చలు గమనించండి.",
    },
    driver: {
      severe: "డ్రైవర్ మిత్రమా, రోడ్లపై దట్టమైన పొగమంచు ఉంది. లో బీమ్ వాడండి, నెమ్మదిగా నడపండి, ఓవర్‌టేక్ చేయవద్దు.",
      mild: "డ్రైవర్ మిత్రమా, ఉదయం తేలికపాటి పొగమంచు ఉంది. అద్దం శుభ్రంగా ఉంచండి, నెమ్మదిగా నడపండి.",
    },
    elderly: {
      severe: "పెద్దలారా, ఈ ఉదయం చలి వల్ల బీపీ పెరగవచ్చు. వెచ్చని దుస్తులు ధరించండి, మందులు సమయానికి వేసుకోండి, తెల్లవారుజామున నడక మానండి.",
      mild: "పెద్దలారా, ఉదయం కొంచెం చల్లగా ఉంది. తేలికపాటి స్వెటర్ ధరించి, ఎండ వచ్చాక నడవండి.",
    },
    student: {
      severe: "ప్రియమైన విద్యార్థీ, పొగమంచు వల్ల బడి దారి ప్రమాదకరంగా ఉంది. మెరిసే రంగు దుస్తులు ధరించండి, చెవులు చేతులు కప్పుకోండి, జాగ్రత్తగా నడవండి.",
      mild: "ప్రియమైన విద్యార్థీ, ఉదయం చల్లగా ఉంది. స్వెటర్ తీసుకెళ్లండి, వేడి అల్పాహారం తిని బడికి వెళ్లండి.",
    },
    parent: {
      severe: "ప్రియమైన తల్లిదండ్రులారా, ఈ చలి చిన్న పిల్లలకు కష్టం. వారికి మూడు పొరల దుస్తులు వేయండి, తెల్లవారుజామున పసిపిల్లలను ఇంట్లోనే ఉంచండి.",
      mild: "ప్రియమైన తల్లిదండ్రులారా, ఉదయం చల్లగా ఉంది. పిల్లలకు తేలికపాటి స్వెటర్ ఇవ్వండి, రాత్రి దుప్పటి కప్పండి.",
    },
  },
};

const WINDOW_LINE: Record<Lang, string> = {
  en: "Safest time to go out: {from} to {to}.",
  hi: "बाहर निकलने का सबसे सुरक्षित समय: {from} से {to} तक।",
  te: "బయటకు వెళ్లడానికి సురక్షిత సమయం: {from} నుండి {to} వరకు.",
};

const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");

/** The spoken and shared alert, in the person's language. */
export function alertText(input: {
  lang: Lang;
  persona: PersonaId;
  level: Level;
  score: number;
  city: string;
  from: string;
  to: string;
}): string {
  const values = { city: input.city, score: String(input.score), from: input.from, to: input.to };
  return [
    fill(LEVEL_LINE[input.lang][input.level], values),
    PERSONA_LINE[input.lang][input.persona][tierFor(input.score)],
    fill(WINDOW_LINE[input.lang], values),
  ].join(" ");
}
