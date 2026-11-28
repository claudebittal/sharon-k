export type Locale = "he" | "en";
export const locales: Locale[] = ["en", "he"];
export const defaultLocale: Locale = "en";

export function toLocale(value: string): Locale {
  return (locales as string[]).includes(value) ? (value as Locale) : defaultLocale;
}

// The handwritten "Sharon K" signature mark is a brand asset and stays in
// Latin script in both languages — see components/Hero.tsx.
export const SIGNATURE_NAME = "Sharon K";

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  body: string;
  icon: "music" | "ensemble" | "mic" | "star" | "guitar" | "ring";
  heroButton?: boolean;
  featured?: boolean;
}

export interface SiteContent {
  dir: "rtl" | "ltr";
  htmlLang: string;
  seo: {
    description: string;
  };
  nav: {
    links: NavLink[];
    langSwitchLabel: string;
  };
  hero: {
    name: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: ServiceItem[];
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    quote: string;
    photoCaption: string;
  };
  stages: {
    eyebrow: string;
    heading: string;
    venues: string[];
    mainVideo: { title: string; subtitle: string; href: string; poster: string };
    videos: { title: string; subtitle: string; href: string; poster?: string }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    lead: string;
    email: string;
    whatsappNote: string;
    linksLabel: { youtube: string; spotify: string; instagram: string; facebook: string; linkedin: string };
  };
  footer: string;
}

// Real WhatsApp number, supplied by the site owner. Used only inside wa.me
// links — never render these digits as visible text on the page.
export const WHATSAPP_NUMBER = "972547264411";
export const REAL_EMAIL = "sharonkaniel@gmail.com"; // verified via her Facebook page contact info
export const YOUTUBE_URL = "https://www.youtube.com/c/SharonK";
export const SPOTIFY_URL = "https://open.spotify.com/artist/5LgsUcaI7HLfsfAbbhIEEI";
export const INSTAGRAM_URL = "https://www.instagram.com/sharonkthatsme/";
export const FACEBOOK_URL = "https://www.facebook.com/SharonKLive";
export const LINKEDIN_URL = "https://www.linkedin.com/in/sharon-kaniel-960175447/";
export const QUOTE_WEBHOOK_URL = "https://claudeb.app.n8n.cloud/webhook/sharon-k-quote-request";
export const DEBUT_SINGLE_VIDEO = "https://www.youtube.com/watch?v=1P-2zfB96V0";

export const content: Record<Locale, SiteContent> = {
  he: {
    dir: "rtl",
    htmlLang: "he",
    seo: {
      description:
        "זמרת סול ו-R&B מתל אביב, בוגרת בית הספר רימון, שהופיעה מתל אביב ועד ניו יורק ולוס אנג׳לס. מופעים, הדרכה והפקה שמשאירים את הקהל עם חיוך ועם שיר בראש.",
    },
    nav: {
      links: [
        { label: "מה אני עושה", href: "#services" },
        { label: "סרטונים", href: "#stages" },
        { label: "עליי", href: "#about" },
        { label: "יצירת קשר", href: "#contact" },
      ],
      langSwitchLabel: "English",
    },
    hero: {
      name: "שרון קניאל",
    },
    services: {
      eyebrow: "מה אני עושה",
      heading: "מה שאני עושה. סטנדרט אחד.",
      intro: "מבמה בינלאומית ועד אולפן הקלטות — בכל תחום אני מביאה את אותה מקצועיות, אנרגיה חיה ותשומת לב לפרטים, מהשיחה הראשונה ועד הרגע שאחרי המופע.",
      items: [
        {
          id: "my-music",
          title: "המוזיקה שלי",
          body: "שירים מקוריים, קאברים והפקה מוזיקלית. הסינגל והקליפ הראשונים שלי, 'No Junkfood Boys' משנת 2021, נכתבו, הולחנו והופקו יחד עם עידו מימון — אותה רמה ואותה אוזן מוזיקלית שאני מביאה לכל פרויקט היום.",
          icon: "music",
          heroButton: true,
        },
        {
          id: "band-leader",
          title: "הובלת הרכבים וניהול מוזיקלי",
          body: "הובלת להקות, מקהלות והרכבים חיים לכל סוג של במה — מהרכבי נוער וקהילה ועד להקה מלאה לחתונות, ימי הולדת וטקסים. ליווי מלא מהחזרה הראשונה ועד הרגע שאחרי ההופעה.",
          icon: "ensemble",
          heroButton: true,
        },
        {
          id: "session-vocalist",
          title: "זמרת הקלטות",
          body: "קול מקצועי להקלטות — שירה ראשית וליווי קולי לפרויקטים מוזיקליים, מהאולפן ועד התוצר הסופי.",
          icon: "mic",
          heroButton: true,
        },
        {
          id: "kids-section",
          title: "עולם הילדים",
          body: "פעילות מוזיקלית וליווי קולי לילדים — הפרטים המלאים בדרך.",
          icon: "star",
          heroButton: true,
        },
        {
          id: "corporate",
          title: "להקה חיה לחברות ולצוותי הייטק",
          body: "ערבי חברה, ימי גיבוש ואירועי חג. מופע אינטראקטיבי שבו העובדים לא רק מקשיבים — הם שרים, מופיעים ויוצאים מגובשים ומחוברים יותר.",
          icon: "guitar",
          heroButton: true,
          featured: true,
        },
        {
          id: "private-shows",
          title: "הופעות פרטיות",
          body: "שירה חיה עם להקה מלאה או בהרכב קטן: סול, R&B, פופ ושירים עבריים — לחתונות, ימי הולדת וטקסים.",
          icon: "ring",
          heroButton: true,
        },
      ],
    },
    about: {
      eyebrow: "נעים להכיר",
      heading: "שרון קניאל",
      paragraphs: [
        "אני זמרת ויוצרת מתל אביב, בוגרת בית הספר למוזיקה רימון. גדלתי על סול, R&B ופופ, ושרתי על במות בישראל, בניו יורק, בלוס אנג׳לס ובתאילנד.",
        "ב-2021 הוצאתי את הסינגל והקליפ הראשון שלי, No Junkfood Boys, שכתבתי, הלחנתי והפקתי יחד עם עידו מימון. היום אני מביאה את אותה אנרגיה לאירועים, להרכבים ולארגונים.",
      ],
      quote: "כל מופע, כל חזרה וכל שיר מתחילים מאותו מקום: לתת לאנשים לצאת עם חיוך.",
      photoCaption: "על הבמה עם הלהקה",
    },
    stages: {
      eyebrow: "סרטונים",
      heading: "וידאו",
      venues: [
        "Blue Room, לוס אנג׳לס",
        "Cafe Wha, ניו יורק",
        "Mike's Place, תל אביב",
        "צ׳יאנג מאי, תאילנד",
        "תל אביב",
        "בוגרת רימון",
      ],
      mainVideo: {
        title: "No Junkfood Boys",
        subtitle: "קליפ רשמי · סינגל בכורה מקורי",
        href: "https://www.youtube.com/watch?v=1P-2zfB96V0",
        poster: "/img/clip.jpg",
      },
      videos: [
        { title: "All I Do | Stevie Wonder", subtitle: "הופעה חיה ב-Blue Room, לוס אנג׳לס", href: "https://www.youtube.com/watch?v=d9GhGvDYdz4", poster: "/img/blueroom.jpg" },
        { title: "להקה חיה לאירועים", subtitle: "טעימה מהופעות באירועים", href: "https://www.youtube.com/watch?v=ciwM8QWrs0w", poster: "/img/liveband.jpg" },
        { title: "Through the Fire | Chaka Khan", subtitle: "הופעה חיה ב-Cafe Wha, ניו יורק", href: "https://www.youtube.com/watch?v=aWfMZZ5E_7Y" },
        { title: "חורף | גידי גוב", subtitle: "קאבר בעברית", href: "https://www.youtube.com/watch?v=1rrTHI-LLEk" },
        { title: "משאפ סוכות", subtitle: "מושלם לאירועי חג בארגונים", href: "https://www.youtube.com/watch?v=_AkjF8vIpf4" },
      ],
    },
    contact: {
      eyebrow: "יצירת קשר",
      heading: "בואו נדבר",
      lead: "ספרו לנו קצת על הפרויקט — מופע לארגון, הדרכת הרכב, הפקה מוזיקלית, אירוע פרטי או שיתוף פעולה יצירתי — ונחזור אליכם עם הצעה מותאמת אישית תוך יום עבודה.",
      email: REAL_EMAIL,
      whatsappNote: "פתיחת וואטסאפ עם הצוות של שרון",
      linksLabel: { youtube: "יוטיוב", spotify: "ספוטיפיי", instagram: "אינסטגרם", facebook: "פייסבוק", linkedin: "לינקדאין" },
    },
    footer: "Sharon K | שרון קניאל | זמרת, מדריכת הרכבים ומפיקה מוזיקלית | תל אביב",
  },
  en: {
    dir: "ltr",
    htmlLang: "en",
    seo: {
      description:
        "A Tel Aviv-based soul and R&B singer-songwriter, Rimon School of Music graduate, who has performed from Tel Aviv to New York and Los Angeles. Performances, coaching, and production that leave audiences smiling, with a song stuck in their heads.",
    },
    nav: {
      links: [
        { label: "What I Do", href: "#services" },
        { label: "Videos", href: "#stages" },
        { label: "About", href: "#about" },
        { label: "Contact", href: "#contact" },
      ],
      langSwitchLabel: "עברית",
    },
    hero: {
      name: "Sharon Kaniel",
    },
    services: {
      eyebrow: "What I Do",
      heading: "What I Do. One Standard.",
      intro: "From international stages to the recording studio — every field gets the same professionalism, live energy, and attention to detail, from the first conversation to the moment after the show.",
      items: [
        {
          id: "my-music",
          title: "My Music",
          body: "Original songs, covers, and production. My 2021 debut single and video, 'No Junkfood Boys,' was written, composed, and produced together with Ido Maimon — the same ear and standard I bring to every project today.",
          icon: "music",
          heroButton: true,
        },
        {
          id: "band-leader",
          title: "Band Leader and Music Director",
          body: "Leading bands, choirs, and live ensembles for every kind of stage — from community and youth groups to a full live band for weddings, birthdays, and ceremonies. Full support from the first rehearsal to the moment after the show.",
          icon: "ensemble",
          heroButton: true,
        },
        {
          id: "session-vocalist",
          title: "Session Vocalist",
          body: "Professional lead and backing vocals for recording projects — from the studio session to the finished track.",
          icon: "mic",
          heroButton: true,
        },
        {
          id: "kids-section",
          title: "Kids' Section",
          body: "Musical activities and vocal coaching for kids — full details coming soon.",
          icon: "star",
          heroButton: true,
        },
        {
          id: "corporate",
          title: "Live Band for Companies and Tech Teams",
          body: "Company nights, team-building days, and holiday events. An interactive show where employees don't just listen — they sing, perform, and leave more connected and energized.",
          icon: "guitar",
          heroButton: true,
          featured: true,
        },
        {
          id: "private-shows",
          title: "Private Shows",
          body: "Live singing with a full band or a small lineup: soul, R&B, pop, and Hebrew songs — for weddings, birthdays, and ceremonies.",
          icon: "ring",
          heroButton: true,
        },
      ],
    },
    about: {
      eyebrow: "Nice to meet you",
      heading: "Sharon Kaniel",
      paragraphs: [
        "I'm a singer-songwriter from Tel Aviv, a graduate of the Rimon School of Music. I grew up on soul, R&B, and pop, and I've sung on stages in Israel, New York, Los Angeles, and Thailand.",
        "In 2021 I released my debut single and music video, No Junkfood Boys, which I wrote, composed, and produced together with Ido Maimon. Today I bring that same energy to events, ensembles, and companies.",
      ],
      quote: "Every show, every rehearsal, every song starts from the same place: sending people home with a smile.",
      photoCaption: "On stage with the band",
    },
    stages: {
      eyebrow: "Videos",
      heading: "Video",
      venues: [
        "Blue Room, Los Angeles",
        "Cafe Wha, New York",
        "Mike's Place, Tel Aviv",
        "Chiang Mai, Thailand",
        "Tel Aviv",
        "Rimon Graduate",
      ],
      mainVideo: {
        title: "No Junkfood Boys",
        subtitle: "Official video · original debut single",
        href: "https://www.youtube.com/watch?v=1P-2zfB96V0",
        poster: "/img/clip.jpg",
      },
      videos: [
        { title: "All I Do | Stevie Wonder", subtitle: "Live at Blue Room, Los Angeles", href: "https://www.youtube.com/watch?v=d9GhGvDYdz4", poster: "/img/blueroom.jpg" },
        { title: "Live Band for Events", subtitle: "A taste of live event performances", href: "https://www.youtube.com/watch?v=ciwM8QWrs0w", poster: "/img/liveband.jpg" },
        { title: "Through the Fire | Chaka Khan", subtitle: "Live at Cafe Wha, New York", href: "https://www.youtube.com/watch?v=aWfMZZ5E_7Y" },
        { title: "Choref | Gidi Gov", subtitle: "Hebrew cover", href: "https://www.youtube.com/watch?v=1rrTHI-LLEk" },
        { title: "Sukkot Mashup", subtitle: "Perfect for corporate holiday events", href: "https://www.youtube.com/watch?v=_AkjF8vIpf4" },
      ],
    },
    contact: {
      eyebrow: "Get in Touch",
      heading: "Let's Talk",
      lead: "Tell us about the project — a corporate show, ensemble coaching, music production, a private event, or a creative collaboration — and we'll get back to you with a tailored proposal within one business day.",
      email: REAL_EMAIL,
      whatsappNote: "Open WhatsApp with Sharon's team",
      linksLabel: { youtube: "YouTube", spotify: "Spotify", instagram: "Instagram", facebook: "Facebook", linkedin: "LinkedIn" },
    },
    footer: "Sharon K | Sharon Kaniel | Singer, Ensemble Coach & Music Producer | Tel Aviv",
  },
};
