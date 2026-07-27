// ARMuse AI - Comprehensive Museum Dataset

export const MUSEUM_INFO = {
  name: "Metropolis International Museum of Heritage & Art",
  tagline: "Where Ancient Wonders Meet Next-Gen Augmented Reality",
  hours: "9:00 AM - 8:00 PM Daily",
  address: "750 Grand Avenue, Cultural Quarter",
  currentCrowdLevel: "Moderate (42% Capacity)",
  wings: [
    { id: "wing-a", name: "Wing A: Antiquities & Pharaohs", floor: 1 },
    { id: "wing-b", name: "Wing B: Classical Sculptures & Masterpieces", floor: 1 },
    { id: "wing-c", name: "Wing C: Renaissance & Modern Canvas", floor: 2 },
    { id: "wing-d", name: "Wing D: Paleontology & Prehistoric Fossils", floor: 2 }
  ]
};

export const EXHIBITS_DATA = [
  {
    id: "exhibit-1",
    name: "Golden Burial Mask of King Tutankhamun",
    tagline: "Symbol of Divine Royalty and Ancient Egyptian Craftsmanship",
    category: "Antiquities",
    wing: "wing-a",
    room: "Room 102 - Royal Vault",
    era: "c. 1323 BC (18th Dynasty)",
    origin: "Valley of the Kings, Thebes, Egypt",
    materials: "Solid Gold, Lapis Lazuli, Turquoise, Carnelian, Obsidian",
    artist: "Royal Artisans of Ancient Thebes",
    thumbnail: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80",
    arTargetImage: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Discovered in 1922 by Howard Carter, this iconic 11kg gold death mask protected the mummy of the young Pharaoh Tutankhamun.",
    fullDescription: "The mask of Tutankhamun is one of the best-known works of art in the world. Bearing the facial features of the boy pharaoh, it features royal symbols including the Nemes headcloth, the vulture (Nekhbet), and cobra (Wadjet) representing unification of Upper and Lower Egypt. In AR, you can inspect micro-inscriptions from the Book of the Dead carved on the shoulders.",
    funFacts: [
      "The mask weighs 10.23 kg (22.5 lbs) of pure 23-karat gold.",
      "The spell inscribed on the shoulders was believed to enable the pharaoh to hear and see in the underworld.",
      "Lapis lazuli used in the eyes was imported over 2,000 miles from Badakhshan (modern Afghanistan)."
    ],
    audioGuideUrl: "tutankhamun_audio",
    audioTranscript: "Welcome to the Royal Vault. Before you sits the death mask of King Tutankhamun, crafted over 3,300 years ago...",
    reconstruction: {
      damagedDescription: "Original weathered state with restored lapis inlay line gaps.",
      reconstructedDescription: "Full 3D holographic reconstruction showing the pristine burial tomb chamber as it stood in 1323 BC with glowing golden sarcophagus layers.",
      reconstructed3DType: "tutankhamun_mask"
    },
    meshType: "tutankhamun_mask",
    coordinates: { x: 28, y: 35, floor: 1 },
    quiz: [
      {
        question: "Which archeologist uncovered King Tutankhamun's tomb in 1922?",
        options: ["Howard Carter", "Lord Carnarvon", "Jean-François Champollion", "Auguste Mariette"],
        correctIndex: 0,
        explanation: "British archeologist Howard Carter discovered the intact tomb in November 1922."
      },
      {
        question: "What animal symbols sit atop the Pharaoh's nemes headcloth?",
        options: ["Falcon & Lion", "Vulture & Cobra", "Scorpion & Anubis", "Ibis & Beetle"],
        correctIndex: 1,
        explanation: "The vulture (Nekhbet) and cobra (Wadjet) protected Upper and Lower Egypt."
      }
    ],
    nftMetadata: {
      tokenId: "ARMUSE-EGYPT-001",
      name: "Tutankhamun Royal Relic NFT Pass",
      rarity: "Legendary",
      image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=400&q=80"
    }
  },
  {
    id: "exhibit-2",
    name: "The Rosetta Stone",
    tagline: "Key to Deciphering Ancient Egyptian Hieroglyphs",
    category: "Antiquities",
    wing: "wing-a",
    room: "Room 101 - Epigraphy Gallery",
    era: "196 BC (Ptolemaic Period)",
    origin: "Rashid (Rosetta), Egypt",
    materials: "Granodiorite Stela Fragment",
    artist: "Ptolemy V Epiphanes Scribes",
    thumbnail: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    arTargetImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Inscribed in three scripts (Hieroglyphic, Demotic, Ancient Greek), this decree enabled Thomas Young and Jean-François Champollion to unlock ancient Egypt.",
    fullDescription: "Discovered in 1799 during Napoleon's Egyptian Campaign, the Rosetta Stone holds a decree issued at Memphis on behalf of King Ptolemy V. Because the text appears in three distinct scripts, scholars used the known Ancient Greek text to crack the secret code of hieroglyphics.",
    funFacts: [
      "The stone is not black basalt as long believed, but a dark grey granodiorite rock.",
      "Champollion collapsed from exhaustion for five days after realizing he had solved the hieroglyphic alphabet.",
      "The top hierarchy fragment contains only 14 lines of the original hieroglyphic text."
    ],
    audioGuideUrl: "rosetta_stone_audio",
    audioTranscript: "Step closer to the granodiorite slab. Notice the sharp division between three distinct writing scripts...",
    reconstruction: {
      damagedDescription: "Current broken top-left and top-right corners missing from antiquity.",
      reconstructedDescription: "Full 3D AR digital reconstruction showing the complete 1.5-meter-tall rounded stela erected in a temple in 196 BC.",
      reconstructed3DType: "rosetta_stone"
    },
    meshType: "rosetta_stone",
    coordinates: { x: 45, y: 22, floor: 1 },
    quiz: [
      {
        question: "How many language scripts are carved into the Rosetta Stone?",
        options: ["Two", "Three", "Four", "Five"],
        correctIndex: 1,
        explanation: "Hieroglyphic (for priests), Demotic (everyday script), and Ancient Greek (administration)."
      }
    ],
    nftMetadata: {
      tokenId: "ARMUSE-ROSETTA-002",
      name: "Rosetta Decipherment Badge NFT",
      rarity: "Epic",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80"
    }
  },
  {
    id: "exhibit-3",
    name: "Winged Victory of Samothrace",
    tagline: "Masterpiece of Hellenistic Sculptural Motion & Emotion",
    category: "Sculpture",
    wing: "wing-b",
    room: "Room 205 - Grand Staircase Atrium",
    era: "c. 190 BC (Hellenistic Greece)",
    origin: "Island of Samothrace, Greece",
    materials: "Parian Marble & Lartos Marble Prow",
    artist: "Rhodian Sculptor (Pythokritos attributed)",
    thumbnail: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80",
    arTargetImage: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Depicting Nike, goddess of victory, descending onto a warship prow with wind-blown drapery and majestic wings.",
    fullDescription: "Discovered in 1863 on Samothrace, this breathtaking Hellenistic masterpiece stands 5.57 meters high including its ship base. The sculpture conveys dramatic wind, momentum, and divine majesty despite missing its head and arms.",
    funFacts: [
      "Nike's right wing is actually a modern plaster mirror-image cast of her surviving left wing.",
      "The monument celebrated naval victories by the island kingdom of Rhodes.",
      "Small marble fragments of Nike's right hand were uncovered in 1950 with outstretched fingers."
    ],
    audioGuideUrl: "nike_samothrace_audio",
    audioTranscript: "Look up at the sweeping motion of Nike's wings. Notice how the marble drapery clings to her body as if soaked by sea spray...",
    reconstruction: {
      damagedDescription: "Surviving headless and armless marble statue on ship prow.",
      reconstructedDescription: "Full AR restoration placing the golden head, outstretched right arm holding a battle horn, and vibrant painted marble details as placed in the Sanctuary of the Great Gods.",
      reconstructed3DType: "winged_victory"
    },
    meshType: "winged_victory",
    coordinates: { x: 72, y: 55, floor: 1 },
    quiz: [
      {
        question: "Which Greek goddess is represented by the Winged Victory of Samothrace?",
        options: ["Athena", "Nike", "Aphrodite", "Artemis"],
        correctIndex: 1,
        explanation: "Nike is the Greek goddess personifying triumph and victory."
      }
    ],
    nftMetadata: {
      tokenId: "ARMUSE-NIKE-003",
      name: "Winged Victory Holographic NFT",
      rarity: "Legendary",
      image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=400&q=80"
    }
  },
  {
    id: "exhibit-4",
    name: "Tyrannosaurus Rex Fossil 'Apex'",
    tagline: "70-Million-Year-Old Apex Predator Skeleton",
    category: "Paleontology",
    wing: "wing-d",
    room: "Room 401 - Jurassic & Cretaceous Hall",
    era: "Late Cretaceous (c. 68-66 Million Years Ago)",
    origin: "Hell Creek Formation, Montana, USA",
    materials: "Fossilized Bone, Mineralized Calcite Matrix",
    artist: "Nature / Earth Geologic Processes",
    thumbnail: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
    arTargetImage: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
    shortDescription: "A 40-foot-long complete fossilized T-Rex skeleton with intact serrated teeth and bite force evidence.",
    fullDescription: "Apex is one of the largest and most complete T-Rex specimens ever excavated. With 60 razor-sharp teeth up to 12 inches long, this fossil provides structural proof of a 12,000-pound bite force. Use AR to bring the dinosaur to life with muscle, skin, and motion audio.",
    funFacts: [
      "T-Rex had a bite force of over 12,800 lbs — enough to crush an automobile.",
      "Its binocular vision exceeded that of modern hawks.",
      "Microscopic analysis suggests T-Rex possessed proto-feathers along its neck and spine."
    ],
    audioGuideUrl: "trex_audio",
    audioTranscript: "Stand back as you face the open jaws of Apex the T-Rex. Toggle AR mode to superimpose living skin and muscle...",
    reconstruction: {
      damagedDescription: "Fossilized dark mineral skeleton mounted on steel supports.",
      reconstructedDescription: "Interactive AR digital twin showing a living, breathing T-Rex with textured scales, feathers, and audible roaring sounds.",
      reconstructed3DType: "trex_skeleton"
    },
    meshType: "trex_skeleton",
    coordinates: { x: 30, y: 70, floor: 2 },
    quiz: [
      {
        question: "What was the estimated bite force of an adult Tyrannosaurus Rex?",
        options: ["1,200 lbs", "5,000 lbs", "12,800 lbs", "30,000 lbs"],
        correctIndex: 2,
        explanation: "T-Rex could crush bones with a crushing bite force exceeding 12,800 pounds."
      }
    ],
    nftMetadata: {
      tokenId: "ARMUSE-TREX-004",
      name: "T-Rex Apex Predator NFT Pass",
      rarity: "Rare",
      image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80"
    }
  },
  {
    id: "exhibit-5",
    name: "Leonardo da Vinci's Mechanical Astrolabe",
    tagline: "Renaissance Celestial Computing and Astrological Precision",
    category: "Renaissance Science",
    wing: "wing-c",
    room: "Room 302 - Da Vinci Codex Room",
    era: "c. 1504 AD (Italian Renaissance)",
    origin: "Florence, Italy",
    materials: "Brass, Gilded Copper, Hand-Engraved Zinc",
    artist: "Leonardo da Vinci Workshop",
    thumbnail: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80",
    arTargetImage: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80",
    shortDescription: "An intricate planetary calculator designed by Da Vinci to track stars, lunar phases, and maritime navigation.",
    fullDescription: "Exhibiting over 40 interlocking brass gears, this astrolabe allowed navigators to calculate latitude, time, and planetary alignment. In AR, you can activate the 'Explode Gears' feature to inspect the internal spring-loaded differential mechanisms.",
    funFacts: [
      "Contains Da Vinci's secret mirror-writing carved onto the main gear wheel.",
      "Predicted lunar eclipses with 99.4% accuracy.",
      "Discovered hidden inside a secret drawer of a Renaissance cabinet in 1988."
    ],
    audioGuideUrl: "astrolabe_audio",
    audioTranscript: "Observe the gleaming brass rings of Da Vinci's astrolabe. Tap 'Explode Parts' to separate each hand-cut gear...",
    reconstruction: {
      damagedDescription: "Aged patina brass instrument with minor oxidation.",
      reconstructedDescription: "Animated 3D holographic model demonstrating the rotating gears aligning with celestial constellations in real-time.",
      reconstructed3DType: "astrolabe"
    },
    meshType: "astrolabe",
    coordinates: { x: 60, y: 40, floor: 2 },
    quiz: [
      {
        question: "What unique writing technique did Leonardo da Vinci use in his notes and gear engravings?",
        options: ["Coded Cipher", "Mirror Writing", "Greek Script", "Binary Code"],
        correctIndex: 1,
        explanation: "Da Vinci famously wrote from right to left in mirror script."
      }
    ],
    nftMetadata: {
      tokenId: "ARMUSE-DAVINCI-005",
      name: "Da Vinci Astrolabe Codex NFT",
      rarity: "Epic",
      image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=400&q=80"
    }
  }
];

export const GUIDED_TOURS = [
  {
    id: "tour-highlights",
    title: "Must-See Wonders of Human Civilization",
    duration: "45 Minutes",
    distance: "420 meters",
    suitableFor: "First-Time Visitors & Families",
    exhibitIds: ["exhibit-1", "exhibit-2", "exhibit-3"],
    badgeReward: "Master Explorer Badge",
    description: "An express journey through the greatest icons of Egypt, Greece, and ancient epigraphy."
  },
  {
    id: "tour-science",
    title: "Prehistoric Predators & Renaissance Geniuses",
    duration: "60 Minutes",
    distance: "650 meters",
    suitableFor: "Science & History Enthusiasts",
    exhibitIds: ["exhibit-4", "exhibit-5", "exhibit-2"],
    badgeReward: "Polymath Pioneer Badge",
    description: "Explore million-year-old fossils alongside da Vinci's groundbreaking mechanical inventions."
  },
  {
    id: "tour-wheelchair",
    title: "Accessible Masterpieces Route (No Stairs)",
    duration: "50 Minutes",
    distance: "380 meters",
    suitableFor: "Wheelchair & Low Mobility Visitors",
    exhibitIds: ["exhibit-1", "exhibit-2", "exhibit-5"],
    badgeReward: "Inclusive Explorer Badge",
    description: "Smooth elevator-connected paths with high-contrast seating stops."
  }
];

export const CROWD_ANALYTICS_DATA = {
  currentOverallDensity: 42,
  peakHoursToday: "2:00 PM - 4:00 PM",
  predictedQuietTime: "5:30 PM - 8:00 PM",
  wingDensity: [
    { wingId: "wing-a", name: "Wing A (Tutankhamun)", density: 78, status: "High", color: "#ef4444" },
    { wingId: "wing-b", name: "Wing B (Samothrace)", density: 54, status: "Moderate", color: "#f59e0b" },
    { wingId: "wing-c", name: "Wing C (Da Vinci)", density: 32, status: "Low", color: "#10b981" },
    { wingId: "wing-d", name: "Wing D (Paleontology)", density: 41, status: "Moderate", color: "#3b82f6" }
  ],
  hourlyForecast: [
    { time: "9 AM", count: 120 },
    { time: "10 AM", count: 280 },
    { time: "11 AM", count: 450 },
    { time: "12 PM", count: 620 },
    { time: "1 PM", count: 580 },
    { time: "2 PM", count: 790 },
    { time: "3 PM", count: 830 },
    { time: "4 PM", count: 610 },
    { time: "5 PM", count: 390 },
    { time: "6 PM", count: 240 },
    { time: "7 PM", count: 150 }
  ]
};

export const MULTILINGUAL_DICTIONARY = {
  EN: {
    welcome: "Welcome to ARMuse AI",
    scanExhibit: "Scan Exhibit AR",
    explore3d: "3D & Reconstruction",
    indoorNav: "AR Navigation",
    vrTour: "VR Gallery Walk",
    aiAssistant: "Ask AI Guide",
    quizzes: "Quizzes & NFTs",
    curatorPortal: "Curator Dashboard",
    curatorNotice: "Curator & Admin Portal Active",
    favorites: "Saved Artifacts",
    accessibility: "Accessibility",
    highContrast: "High Contrast",
    largeText: "Large Text",
    audioGuide: "Audio Narration",
    startTour: "Start Guided Tour",
    exploreInAR: "Launch AR Viewfinder",
    explodeModel: "Explode 3D Parts",
    restoreArtifact: "AR Restoration Timeline",
    crowdLevel: "Live Crowd Density"
  },
  ES: {
    welcome: "Bienvenido a ARMuse AI",
    scanExhibit: "Escanear Exposición AR",
    explore3d: "3D y Reconstrucción",
    indoorNav: "Navegación AR",
    vrTour: "Recorrido RV",
    aiAssistant: "Consultar a IA",
    quizzes: "Cuestionarios y NFT",
    curatorPortal: "Panel de Curador",
    curatorNotice: "Modo Administrador Activo",
    favorites: "Artefactos Guardados",
    accessibility: "Accesibilidad",
    highContrast: "Alto Contraste",
    largeText: "Texto Grande",
    audioGuide: "Audioguía",
    startTour: "Iniciar Recorrido",
    exploreInAR: "Visor AR",
    explodeModel: "Desglosar Piezas 3D",
    restoreArtifact: "Línea de Tiempo AR",
    crowdLevel: "Densidad en Vivo"
  },
  FR: {
    welcome: "Bienvenue sur ARMuse AI",
    scanExhibit: "Scanner l'Exposition RA",
    explore3d: "3D et Reconstruction",
    indoorNav: "Navigation RA",
    vrTour: "Visite en VR",
    aiAssistant: "Assistant IA",
    quizzes: "Quiz & NFTs",
    curatorPortal: "Tableau de Conservateur",
    curatorNotice: "Mode Conservateur Actif",
    favorites: "Artefacts Favoris",
    accessibility: "Accessibilité",
    highContrast: "Haut Contraste",
    largeText: "Grand Texte",
    audioGuide: "Guide Audio",
    startTour: "Commencer la Visite",
    exploreInAR: "Viseur RA",
    explodeModel: "Vue Éclatée 3D",
    restoreArtifact: "Chronologie de Restauration",
    crowdLevel: "Fréquentation en Direct"
  },
  DE: {
    welcome: "Willkommen bei ARMuse AI",
    scanExhibit: "Exponat Scannen",
    explore3d: "3D & Rekonstruktion",
    indoorNav: "AR-Navigation",
    vrTour: "VR-Rundgang",
    aiAssistant: "KI-Guide Fragen",
    quizzes: "Quiz & NFTs",
    curatorPortal: "Kurator-Dashboard",
    curatorNotice: "Kurator-Modus Aktiv",
    favorites: "Gespeicherte Exponate",
    accessibility: "Barrierefreiheit",
    highContrast: "Hoher Kontrast",
    largeText: "Großer Text",
    audioGuide: "Audio-Guide",
    startTour: "Tour Starten",
    exploreInAR: "AR-Kamera",
    explodeModel: "3D-Komponenten",
    restoreArtifact: "Historische Rekonstruktion",
    crowdLevel: "Auslastung Live"
  }
};
