import { TechEvent, Product, Sponsor, ContactPerson } from "./types";

export const EVENTS_DATA: TechEvent[] = [
  {
    id: "evt-001",
    title: "RoboWars: Heavyweight Division",
    category: "competition",
    subcategory: "Robotics",
    description: "The ultimate battle of mechanical metal beasts! Witness custom-built heavy combat robots clash in a bulletproof steel arena.",
    longDescription: "RoboWars is the flagship robotics battle royale of Techfest. Teams from across Asia design, build, and weaponize pneumatic, hydraulic, and electrical-powered battle bots to fight for ultimate supremacy inside a high-security steel enclosure. Standard weight category goes up to 150 lbs, showcasing massive impact energies, sparks, and intense technical engineering.",
    date: "2026-12-18",
    time: "10:00 AM - 05:00 PM",
    venue: "Main Arena (Gymkhana Grounds)",
    prizePool: "₹5,00,000",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop",
    registrationOpen: true,
    registrationsCount: 247,
    timelineStep: "Preliminary Round 1 Live",
    isLive: true,
  },
  {
    id: "evt-002",
    title: "National Coding Olympiad: Hack-In-Sync",
    category: "competition",
    subcategory: "Computer Science",
    description: "A 36-hour intense hackathon to build production-grade web solutions and solve complex algorithmic problems.",
    longDescription: "Join the most prestigious coding hackathon of the computer science sphere. Hack-In-Sync calls upon developers to prototype AI-assisted systems, climate-tech databases, and high-performance routing apps under tight constraints. Over 500 programmers compete in front of global recruiters with elite mentor counseling sessions.",
    date: "2026-12-19",
    time: "09:00 AM onwards (Continuous)",
    venue: "Main Seminar Hall & CSE Labs",
    prizePool: "₹3,50,000",
    image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=800&auto=format&fit=crop",
    registrationOpen: true,
    registrationsCount: 412,
    timelineStep: "Hacking Stage Active",
    isLive: true,
  },
  {
    id: "evt-003",
    title: "Aerospace Design Challenge: Icarus",
    category: "competition",
    subcategory: "Aerospace",
    description: "Design and fly autonomous fixed-wing model UAVs with specialized payload execution drills.",
    longDescription: "Icarus puts your knowledge of flight mechanics, avionics, and composite structures to the test. Teams must design, build, and calibrate RC fixed-wing model aircraft to navigate complex obstacle-ridden dynamic airstrips, deliver sensitive payload packages, and land safely with structural integrity telemetry.",
    date: "2026-12-18",
    time: "11:30 AM - 04:30 PM",
    venue: "Airstrip Flying Ground",
    prizePool: "₹2,50,000",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    registrationOpen: true,
    registrationsCount: 118,
    timelineStep: "Wind-Tunnel Safety Check completed",
    isLive: false,
  },
  {
    id: "evt-004",
    title: "Quantum Computing & Cryptography",
    category: "workshop",
    subcategory: "Emerging Tech",
    description: "Hands-on engineering lab to run algorithms directly on cloud-hosted real cryogenic quantum hardware processors.",
    longDescription: "A comprehensive deep dive into Qubits, superposition, entanglement, Quantum Key Distribution (QKD), and Shor's Algorithm. Conducted by senior quantum architects from collaborative industrial laboratories. Standard computing terminals will be assigned to each seat.",
    date: "2026-12-20",
    time: "02:00 PM - 05:00 PM",
    venue: "Physics Block Auditorium",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    registrationOpen: true,
    registrationsCount: 185,
    timelineStep: "Live Lab Terminals Ready",
    isLive: true,
  },
  {
    id: "evt-005",
    title: "International Science Exhibitions",
    category: "exhibition",
    subcategory: "Global Innovation",
    description: "Behold ground-breaking global solutions from universities across Geneva, Tokyo, Munich, and California.",
    longDescription: "A massive open-to-public indoor gallery displaying breakthrough patents, clean hydrogen power reactors, prosthetic limbs responsive to EEG signals, orbital cubesat satellites, and nanomedicinal delivery capsules. Witness interactive exhibits with state-of-the-art live scientific visualizations.",
    date: "2026-12-18",
    time: "09:30 AM - 06:00 PM",
    venue: "Exhibition Center (Halls A & B)",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
    registrationOpen: false,
    registrationsCount: 3200,
    timelineStep: "Public Visuals Active",
    isLive: true,
  },
  {
    id: "evt-006",
    title: "Keynote Lecture: Future of Artificial General Intelligence",
    category: "lecture",
    subcategory: "Keynote Panels",
    description: "Distinguished tech founders and Turing laureates debate safety, neural architectures, and cognitive compute systems.",
    longDescription: "Attend highly anticipated panels and live keynote lectures delivered by globally renowned researchers at the forefront of generative artificial intelligence and neural processors. Learn about neuromorphic chips, swarm computing, and the path to standard functional AGI with ethical guardrails.",
    date: "2026-12-20",
    time: "11:00 AM - 01:00 PM",
    venue: "Convocation Hall",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
    registrationOpen: true,
    registrationsCount: 1540,
    timelineStep: "Awaiting Speaker Lineup",
    isLive: false,
  },
  {
    id: "evt-007",
    title: "Bio-Mimetic Robotics: Swarm Tech",
    category: "workshop",
    subcategory: "Robotics",
    description: "Master navigation protocols for insect-like micro flying robots performing collective search drills.",
    longDescription: "Explore multi-agent reinforcement learning controls for tiny micro quadcopters. Understand positional sensors, mesh networking, obstacle collision protocols, and interactive sensory mapping inside dense smoke boundaries.",
    date: "2026-12-19",
    time: "10:00 AM - 01:00 PM",
    venue: "Bio-Engineering Laboratory",
    image: "https://images.unsplash.com/photo-1531747118685-ca8fa6e08806?q=80&w=800&auto=format&fit=crop",
    registrationOpen: true,
    registrationsCount: 95,
    timelineStep: "Kit Allocation Phase",
    isLive: false,
  }
];

export const PRODUCTS_DATA: Product[] = [
  {
    id: "prod-001",
    name: "Official Techfest 2026 Cyber Hoodie",
    price: 1499,
    originalPrice: 1999,
    description: "Premium heavy-blend black hoodie featuring integrated geometric cyber graphics in reflective high-density ink. Includes deep side pockets, dual-layered hood, and soft inner fleece lining.",
    category: "apparel",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    rating: 4.9,
    reviewsCount: 142,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
    stock: 45
  },
  {
    id: "prod-002",
    name: "Overclocked Science & Dev T-Shirt",
    price: 599,
    originalPrice: 799,
    description: "Ultra-soft 100% combed cotton jersey structured t-shirt. Adorned with a futuristic high-contrast blueprint vector print celebrating global innovation.",
    category: "apparel",
    sizes: ["S", "M", "L", "XL", "XXL"],
    rating: 4.8,
    reviewsCount: 228,
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop",
    stock: 120
  },
  {
    id: "prod-003",
    name: "Thermal Smart Insulated Flask",
    price: 1199,
    originalPrice: 1499,
    description: "Double-walled vacuum temperature flask with a built-in LED touch dynamic heat-sensor cap. Finished in matte obsidian black with coordinates of the festival engraved in tactical print.",
    category: "gear",
    rating: 4.7,
    reviewsCount: 89,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=600&auto=format&fit=crop",
    stock: 25
  },
  {
    id: "prod-004",
    name: "Minimalist Grid Vector Canvas Cap",
    price: 499,
    originalPrice: 599,
    description: "Strapback classic structure dynamic visual cap featuring beautiful technical grid detailing embroidered in neon cyan stitching. Fits all sizes with solid metal clasp adjustment.",
    category: "apparel",
    sizes: ["One Size"],
    rating: 4.6,
    reviewsCount: 65,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=600&auto=format&fit=crop",
    stock: 50
  },
  {
    id: "prod-005",
    name: "Obsidian Techfest Mug (350ml)",
    price: 349,
    originalPrice: 449,
    description: "Thick ceramic matte mug with laser-etched circuit board designs. Changes dynamic hues when filled with boiling hot liquids, revealing hidden easter egg source code algorithms.",
    category: "accessory",
    rating: 4.8,
    reviewsCount: 113,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop",
    stock: 80
  },
  {
    id: "prod-006",
    name: "Techfest Hologram Sticker & Badge Bundle",
    price: 199,
    originalPrice: 249,
    description: "Set of 10 ultra-durable, scratch-resistant, water-proof vinyl decals with high-contrast holographic visual effects. Includes 3 heavy metallic pin-back badges.",
    category: "accessory",
    rating: 4.9,
    reviewsCount: 174,
    image: "https://images.unsplash.com/photo-1572375995501-4b0894dbe054?q=80&w=600&auto=format&fit=crop",
    stock: 350
  }
];

export const SPONSORS_DATA: Sponsor[] = [
  {
    id: "spon-001",
    name: "Apex Global Quantum Technologies",
    logo: "⚡ APEX QUANTUM",
    tier: "Title Sponsor",
    description: "Pioneering commercial cryogenic silicon-spin qubits and supercomputing cloud grids driving the next age of planetary research calculations.",
    website: "https://example.com/apex-quantum"
  },
  {
    id: "spon-002",
    name: "Hyperion Autonomous Systems",
    logo: "🤖 HYPERION ROBOTICS",
    tier: "Co-Sponsor",
    description: "Global standard in legged quadruped mechanics, swarm sensor feeds, and autonomous logistic industrial automation solutions.",
    website: "https://example.com/hyperion"
  },
  {
    id: "spon-003",
    name: "Zenith DeepNeuro Infinitum",
    logo: "🧠 ZENITH AI",
    tier: "Co-Sponsor",
    description: "Developing safe, multi-modal cognitive foundational models with sub-second inference architectures powering creative global pipelines.",
    website: "https://example.com/zenith"
  },
  {
    id: "spon-004",
    name: "Stellar Aero Propulsion Lab",
    logo: "🌌 STELLAR PRO-LAB",
    tier: "Technical Partner",
    description: "Premium materials partner supplying lightweight aerospace alloys, advanced avionics controllers, and model flight telemetry chips.",
    website: "https://example.com/stellar"
  },
  {
    id: "spon-005",
    name: "Veridian Renewable Fusion",
    logo: "🌱 VERIDIAN METRICS",
    tier: "Technical Partner",
    description: "Powering Techfest 2026's entire smart grid with zero-emission dry hydrogen container cells and solar farm relays.",
    website: "https://example.com/veridian"
  },
  {
    id: "spon-006",
    name: "Global Tech Chrono Network",
    logo: "📺 CHRONO MEDIA",
    tier: "Media Partner",
    description: "Bringing uninterrupted global virtual live coverage, expert tech panel interviews, and satellite relays straight to millions.",
    website: "https://example.com/chrono"
  }
];

export const CORE_COMMITTEE: ContactPerson[] = [
  {
    id: "cc-001",
    name: "Aryan Malhotra",
    role: "Overall Festival Coordinator",
    department: "Executive Management",
    email: "overallcoordinator@techfest.org",
    phone: "+91 98765 43210",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "cc-002",
    name: "Priya Deshmukh",
    role: "Head of Technical Competitions",
    department: "Competitions Team",
    email: "competitions@techfest.org",
    phone: "+91 98765 43211",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "cc-003",
    name: "Vikram Sengupta",
    role: "Head of Sponsorships & Alliances",
    department: "Corporate Relations",
    email: "sponsorship@techfest.org",
    phone: "+91 98765 43212",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "cc-004",
    name: "Ananya Iyer",
    role: "Public Relations & Media Manager",
    department: "Media Outreach",
    email: "mediahead@techfest.org",
    phone: "+91 98765 43213",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop"
  }
];

export const FESTIVAL_STATS = [
  { value: "175,000+", label: "Staggering Footfall", detail: "Enthusiastic visitors globally" },
  { value: "2,500+", label: "Colleges Represented", detail: "Top engineering & science hubs" },
  { value: "₹45 Lakhs+", label: "Overall Prize Pool", detail: "Rewarding stellar breakthroughs" },
  { value: "45+", label: "Nations Participating", detail: "Global talent cross-collaboration" }
];

export const KEY_MILESTONES = [
  { year: "1998", title: "Inception Phase", text: "Founded inside IIT Bombay with clean coding contests and fundamental robot sprints, logging a humble footfall of 2000." },
  { year: "2008", title: "International Scale Integration", text: "Expanded global boundaries featuring research papers from Geneva, drone maneuvers, and robotic combat squads." },
  { year: "2015", title: "Sustainable Integration Focus", text: "Incubated ecological clean energy segments, solar car rallies, and humanitarian medical innovation exhibitions." },
  { year: "2020", title: "Global Virtual Super-Hub", text: "Successfully navigated complex remote landscapes, offering remote API competitions with a stunning live audience of 500,000+ online viewers." },
  { year: "2026", title: "The Sovereign Cyber Dawn", text: "Integrating real-world Quantum Computing grids, deep brain-computer-interface exhibits, and massive automated robotic combat structures." }
];

export const FAQ_DATA = [
  {
    q: "How can I register for competitions or workshops?",
    a: "You can register directly on this portal! Simply browse to the 'Events' section, filter by category (Competition/Workshop), click 'Register Now' on your preferred item, and provide your credentials. Your customized digital pass will be stored locally."
  },
  {
    q: "Is there any entrance fee to attend the exhibitions?",
    a: "Entrance to all general science exhibitions, visual research corridors, and keynote speeches is entirely free of charge. However, specific premium events and hand-held hardware workshops require dedicated team registration passes."
  },
  {
    q: "Where does Techfest take place?",
    a: "Techfest 2026 is hosted in the expansive verdant campus of Indian Institute of Technology (IIT) Bombay, Powai, Mumbai, Maharashtra, India. Standard local transit hubs connect right to our entry gates."
  },
  {
    q: "Can high school students participate in events?",
    a: "Yes! While standard hackathons target college undergraduates, we hold dedicated junior scientist exhibitions, young maker robotics panels, and introductory computing seminars for high schoolers."
  },
  {
    q: "How does the merch store shipping or pickup work?",
    a: "For all orders placed online, you can secure your products with mock checkout and print your QR-equipped invoice. You can collect your physical gear directly from the official Techfest Merchandise Store outlet (at Gymkhana Grounds, IIT Bombay) during the festival days, or choose home shipping at checkout!"
  }
];
