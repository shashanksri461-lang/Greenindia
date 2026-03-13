import { 
  Sprout, 
  Home, 
  Droplets, 
  Trees, 
  Construction, 
  Waves, 
  Grid, 
  Briefcase 
} from 'lucide-react';

export const services = [
  {
    id: "garden-construction",
    title: "Garden Construction & Maintenance",
    description: "Specialized in Natural Terrace Garden, Vertical Garden, and comprehensive garden maintenance services.",
    icon: Sprout,
    color: "bg-emerald-500",
    fullDescription: "We provide end-to-end garden construction and maintenance services. Our expertise includes designing and implementing natural terrace gardens, vertical gardens, and residential garden spaces that bring nature closer to your living environment.",
    benefits: [
      "Natural Terrace Garden Designing",
      "Vertical Garden Construction",
      "Residential Terrace Garden Designing",
      "Regular Garden Maintenance",
      "Terrace Garden Contractor Services"
    ],
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1598902108854-10e335adac99?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1592150621344-828ec9639a0c?q=80&w=800&auto=format&fit=crop"
    ],
    process: [
      { title: "Site Analysis", description: "Evaluating the space and environmental conditions." },
      { title: "Design Proposal", description: "Creating a customized garden layout and plant selection." },
      { title: "Implementation", description: "Professional installation and planting." },
      { title: "Maintenance", description: "Ongoing care to ensure your garden thrives." }
    ],
    faqs: [
      { q: "Do you provide terrace garden services?", a: "Yes, we specialize in natural and residential terrace garden designing." },
      { q: "What is a vertical garden?", a: "A vertical garden is a technique used to grow plants on a vertically suspended panel by using hydroponics." }
    ],
    products: [
      { name: "Natural Grass Carpet", price: "₹45/sq.ft", img: "https://images.unsplash.com/photo-1592150621344-828ec9639a0c?q=80&w=400&auto=format&fit=crop", description: "High-quality natural grass for lawns and terrace gardens." },
      { name: "Vertical Garden Panels", price: "₹1,200/panel", img: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=400&auto=format&fit=crop", description: "Easy-to-install vertical garden panels for indoor and outdoor use." },
      { name: "Decorative Garden Pots", price: "Starting ₹299", img: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=400&auto=format&fit=crop", description: "A wide variety of ceramic and plastic pots for all plant types." }
    ]
  },
  {
    id: "interior-designing",
    title: "Interior Designing Service",
    description: "Expert interior designing including Wooden Decking, Pergola Fabrication, and Bamboo House Cottages.",
    icon: Home,
    color: "bg-blue-500",
    fullDescription: "Our interior designing services go beyond the ordinary. We specialize in unique outdoor and indoor integrations like wooden decking, pergola fabrication, and authentic bamboo house cottages to create a serene living space.",
    benefits: [
      "Wooden Decking & Flooring",
      "Pergola Fabrication Service",
      "Bamboo House Cottage Construction",
      "Custom Interior Designing",
      "Outdoor Living Space Integration"
    ],
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615876234886-fd9a39faa97f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617806118233-18e1db208fa0?q=80&w=800&auto=format&fit=crop"
    ],
    process: [
      { title: "Consultation", description: "Understanding your vision and functional requirements." },
      { title: "Space Planning", description: "Optimizing the layout for aesthetics and utility." },
      { title: "Material Selection", description: "Choosing high-quality wood, bamboo, and finishes." },
      { title: "Execution", description: "Crafting and installing with precision." }
    ],
    faqs: [
      { q: "What is pergola fabrication?", a: "It involves creating an outdoor garden feature forming a shaded walkway or sitting area." },
      { q: "Do you build bamboo houses?", a: "Yes, we construct eco-friendly and durable bamboo house cottages." }
    ]
  },
  {
    id: "water-fountain",
    title: "Water Fountain Construction",
    description: "Installation and maintenance of Musical Water Fountains, Ring Fountains, and more.",
    icon: Droplets,
    color: "bg-cyan-500",
    fullDescription: "We bring the soothing sound of water to your space with our professional fountain services. From grand musical fountains to elegant ring fountains, we handle installation and long-term maintenance.",
    benefits: [
      "Musical Water Fountain Installation",
      "Ring Fountain Installation",
      "Fountain Repairing Service",
      "Regular Maintenance Services",
      "Custom Fountain Design"
    ],
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534430480872-3498386e7a56?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1541888941259-7a9745b8a6fa?q=80&w=800&auto=format&fit=crop"
    ],
    process: [
      { title: "Hydraulic Design", description: "Planning the water flow and pressure systems." },
      { title: "Structural Work", description: "Building the basin and support structures." },
      { title: "Mechanical Setup", description: "Installing pumps, nozzles, and lighting." },
      { title: "Testing", description: "Ensuring perfect synchronization and performance." }
    ],
    faqs: [
      { q: "Do you repair existing fountains?", a: "Yes, we provide comprehensive fountain repairing and maintenance services." },
      { q: "Can you install musical fountains?", a: "Absolutely, we specialize in high-end musical water fountain installations." }
    ]
  },
  {
    id: "landscaping",
    title: "Landscaping Services",
    description: "Professional Landscape Design, Farmhouse Designing, and Designer Landscape Services.",
    icon: Trees,
    color: "bg-green-600",
    fullDescription: "Transform your land into a masterpiece. Our landscaping services include farmhouse designing, landscape work, and creating designer landscapes that blend architecture with nature.",
    benefits: [
      "Farmhouse Designing Service",
      "Landscape Design & Work",
      "Designer Landscape Services",
      "Greenery Integration",
      "Outdoor Lighting & Pathways"
    ],
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1470058869958-2a77a6711238?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=80&w=800&auto=format&fit=crop"
    ],
    process: [
      { title: "Conceptualization", description: "Developing the theme and vision for the landscape." },
      { title: "Grading & Drainage", description: "Preparing the land for proper water management." },
      { title: "Hardscaping", description: "Installing paths, walls, and structures." },
      { title: "Softscaping", description: "Planting and final aesthetic touches." }
    ],
    faqs: [
      { q: "Do you design farmhouses?", a: "Yes, farmhouse designing is one of our core landscaping services." },
      { q: "What is designer landscaping?", a: "It's a high-end service focusing on unique, artistic landscape creations." }
    ]
  },
  {
    id: "construction",
    title: "Construction Services",
    description: "Wave Pool, Badminton Court, Villa, and Farmhouse Construction Services.",
    icon: Construction,
    color: "bg-orange-500",
    fullDescription: "We provide specialized construction services for recreational and residential projects. From wave pools and badminton courts to luxury villas and farmhouses.",
    benefits: [
      "Wave Pool Construction",
      "Badminton Court Construction",
      "Villa & Farmhouse Construction",
      "Commercial Water Park Construction",
      "Civil Work Services"
    ],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1541888941259-7a9745b8a6fa?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590644365607-1c5a519a9a37?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop"
    ],
    process: [
      { title: "Engineering", description: "Detailed structural and technical planning." },
      { title: "Foundation", description: "Laying the groundwork for durable structures." },
      { title: "Construction", description: "Professional building phase with quality materials." },
      { title: "Finishing", description: "Final touches and safety inspections." }
    ],
    faqs: [
      { q: "Can you build wave pools?", a: "Yes, we specialize in commercial wave pool and water park construction." },
      { q: "Do you build sports courts?", a: "Yes, we construct high-quality badminton and basketball courts." }
    ]
  },
  {
    id: "swimming-pool",
    title: "Swimming Pool Service",
    description: "Construction and maintenance of Resort, Commercial, and Hotel Swimming Pools.",
    icon: Waves,
    color: "bg-sky-600",
    fullDescription: "Expert swimming pool development for resorts, hotels, and commercial spaces. We handle everything from initial design to long-term maintenance.",
    benefits: [
      "Resort Swimming Pool Construction",
      "Commercial Pool Development",
      "Hotel Swimming Pool Services",
      "Regular Pool Maintenance",
      "Water Treatment Solutions"
    ],
    image: "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1572331165267-854da2b10ccc?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1565031491910-e57fac031c41?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?q=80&w=800&auto=format&fit=crop"
    ],
    process: [
      { title: "Design", description: "Custom pool layouts tailored to your space." },
      { title: "Excavation", description: "Professional digging and site preparation." },
      { title: "Plumbing & Shell", description: "Installing filtration and structural shell." },
      { title: "Tiling & Decking", description: "Aesthetic finishing and surrounding area work." }
    ],
    faqs: [
      { q: "Do you maintain hotel pools?", a: "Yes, we offer specialized maintenance services for hotel and resort pools." },
      { q: "What types of pools do you build?", a: "We build resort, commercial, and private luxury swimming pools." }
    ]
  },
  {
    id: "flooring",
    title: "Flooring Services",
    description: "Specialized Sports Flooring for Basketball and Tennis Courts.",
    icon: Grid,
    color: "bg-purple-500",
    fullDescription: "High-performance sports flooring solutions. We specialize in basketball court flooring, tennis court construction, and multi-sport surfaces.",
    benefits: [
      "Basketball Sports Flooring",
      "Tennis Court Construction",
      "Basketball Court Flooring",
      "Durable Multi-sport Surfaces",
      "Professional Court Marking"
    ],
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1505666287802-931dc8394b5f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop"
    ],
    process: [
      { title: "Surface Prep", description: "Ensuring a perfectly level base layer." },
      { title: "Material Application", description: "Applying high-grip, shock-absorbent flooring." },
      { title: "Curing", description: "Allowing the surface to set for maximum durability." },
      { title: "Marking", description: "Professional court line painting according to standards." }
    ],
    faqs: [
      { q: "Do you build tennis courts?", a: "Yes, we provide end-to-end tennis court construction and flooring." },
      { q: "What is sports flooring?", a: "It's a specialized surface designed for safety, performance, and durability in sports." }
    ]
  },
  {
    id: "office-interior",
    title: "Office Interior Designing",
    description: "Commercial Interior Designing and professional workspace optimization.",
    icon: Briefcase,
    color: "bg-slate-700",
    fullDescription: "Optimize your workspace for productivity and style. We provide commercial interior designing services that reflect your brand's identity.",
    benefits: [
      "Commercial Interior Designing",
      "Workspace Optimization",
      "Modern Office Layouts",
      "Ergonomic Furniture Integration",
      "Brand-aligned Aesthetics"
    ],
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1531973576160-7125cd663d86?q=80&w=800&auto=format&fit=crop"
    ],
    process: [
      { title: "Brand Analysis", description: "Aligning the design with your company culture." },
      { title: "Layout Design", description: "Creating efficient and collaborative workspaces." },
      { title: "Implementation", description: "Full-scale interior fit-out and furnishing." },
      { title: "Final Handover", description: "Ensuring every detail meets your expectations." }
    ],
    faqs: [
      { q: "Do you do commercial interiors?", a: "Yes, we specialize in office and commercial interior designing." },
      { q: "Can you optimize small offices?", a: "Absolutely, we focus on space optimization for any office size." }
    ]
  }
];
