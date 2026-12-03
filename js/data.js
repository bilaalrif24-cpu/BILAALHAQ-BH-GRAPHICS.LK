/* ============================================================
   EDIT YOUR WEBSITE CONTENT HERE
   Change text between quotes, save, refresh. Keep the commas.
   ============================================================ */
window.SITE = {
  contact: {
    whatsapp: "94787899945",            // international format, digits only
    whatsappDisplay: "0787899945",
    instagramUrl: "https://www.instagram.com/bilaal.haq.07/",
    instagramDisplay: "bilaal.haq.07",
    email: "bilaalahemeth24@gmail.com",
    tiktokUrl: "https://www.tiktok.com/@bilaalahemeth",
    tiktokDisplay: "@bilaalahemeth"
  },

  /* Free key from https://web3forms.com (see README).
     While empty, the form offers WhatsApp / email sending instead. */
  web3formsKey: "",

  /* status: "LIVE" | "PROJECT" | "IN DEVELOPMENT"
     url: leave "" if there is no public link yet            */
  projects: [
    {
      name: "BH GRAPHICS",
      category: "Graphic Design & Digital Creative Studio",
      description: "A creative studio providing graphic design, branding and digital creative services.",
      status: "LIVE",
      image: "assets/images/project-bh-graphics.svg",
      url: ""
    },
    {
      name: "NEO.LK",
      category: "Digital Brand & Innovation Hub",
      description: "A digital platform connecting creativity, technology, digital learning and experiences.",
      status: "PROJECT",
      image: "assets/images/project-neo-lk.svg",
      url: ""
    },
    {
      name: "MATHS MASTER",
      category: "Educational Gaming",
      description: "An interactive educational game designed to make mathematics more engaging.",
      status: "LIVE",
      image: "assets/images/project-maths-master.svg",
      url: "https://bhgraphicslk.github.io/MATHS-MASTER/"
    },
    {
      name: "BH POS STUDIO",
      category: "Business Management Software",
      description: "A POS system concept designed for billing, inventory, barcode management and business operations.",
      status: "IN DEVELOPMENT",
      image: "assets/images/project-bh-pos.svg",
      url: "https://bhgraphicslk.github.io/BH-POS-SYSTEM-SRILANKA/"
    },
    {
      name: "FF MASTER",
      category: "Gaming Project",
      description: "An independent gaming project.",
      status: "IN DEVELOPMENT",
      image: "assets/images/project-ff-master.svg",
      url: ""
    }
  ],

  /* group: "design" | "build" | "direct".  icon: a name from ICONS in main.js */
  skills: [
    { name: "Graphic Design",            group: "design", icon: "pen",     note: "Visuals that communicate clearly" },
    { name: "Logo Design",               group: "design", icon: "shapes",  note: "Marks with a simple, strong idea" },
    { name: "Brand Identity",            group: "design", icon: "layers",  note: "Colour, type and voice that match" },
    { name: "HTML",                      group: "build",  icon: "code",    note: "Structured, meaningful pages" },
    { name: "CSS",                       group: "build",  icon: "palette", note: "Layout, styling and motion" },
    { name: "JavaScript",                group: "build",  icon: "braces",  note: "Interaction and logic" },
    { name: "Responsive Web Development",group: "build",  icon: "devices", note: "Sites that fit every screen" },
    { name: "UI/UX Design",              group: "design", icon: "layout",  note: "Interfaces that feel easy to use" },
    { name: "AI Tools",                  group: "direct", icon: "spark",   note: "Faster exploring and prototyping" },
    { name: "Creative Direction",        group: "direct", icon: "compass", note: "Keeping every piece on one idea" }
  ],

  services: [
    { name: "Professional Logo Design", icon: "shapes",  text: "A distinctive mark for your business, channel or project." },
    { name: "Brand Identity Design",    icon: "layers",  text: "Logo, colours and typography that work together." },
    { name: "Social Media Graphics",    icon: "image",   text: "Posts, covers and promotional artwork in a consistent style." },
    { name: "Website Development",      icon: "code",    text: "Responsive websites that look right on phones and desktops." },
    { name: "Creative Digital Designs", icon: "pen",     text: "Posters, flyers and custom digital artwork." },
    { name: "Digital Branding",         icon: "compass", text: "A clear, recognisable presence across your online channels." }
  ]
};
