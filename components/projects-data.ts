export interface Project {
  id: string
  title: string
  category: string
  description: string
  coverImage: string
  year: string
  location: string
  scope: string
  details: string
  images: string[]
  challenge: string
  solution: string
  outcome: string
}

export const projects: Project[] = [
  {
    id: "waterfront-revitalization",
    title: "Waterfront Revitalization Project",
    category: "Public Space Design",
    description: "Transforming an underutilized industrial waterfront into a vibrant mixed-use community space",
    coverImage: "/waterfront-urban-park-design.jpg",
    year: "2023",
    location: "Riverside District",
    scope: "Master Plan, Concept Design",
    details:
      "A comprehensive urban design project focusing on sustainable waterfront development with public promenades, green spaces, and cultural venues.",
    images: ["/waterfront-promenade-design.jpg", "/public-park-urban-waterfront.jpg", "/riverside-development-plan.jpg"],
    challenge:
      "Balancing industrial heritage preservation with modern waterfront activation while managing complex stakeholder interests",
    solution:
      "Developed a phased approach integrating historic landmarks, creating flexible public spaces, and establishing strong community engagement protocols",
    outcome:
      "Approved master plan with 35% increase in public accessible waterfront and 12 new community gathering spaces",
  },
  {
    id: "transit-oriented-development",
    title: "Transit-Oriented Development District",
    category: "Urban Planning & Development",
    description: "Mixed-use neighborhood development centered around rapid transit infrastructure",
    coverImage: "/transit-station-urban-development.jpg",
    year: "2023",
    location: "Central Metropolitan Area",
    scope: "Master Plan, Zoning Strategy",
    details:
      "Strategic urban planning for a high-density, mixed-use transit-oriented development incorporating residential, commercial, and cultural spaces.",
    images: ["/transit-hub-urban-design.jpg", "/mixed-use-development-planning.jpg", "/street-level-pedestrian-design.jpg"],
    challenge: "Creating vibrant, walkable neighborhoods while maximizing density and ensuring traffic management",
    solution:
      "Implemented mixed-income housing strategy, car-free zones, and extensive pedestrian networks with integrated retail spaces",
    outcome: "500+ housing units, 20,000 sq ft of retail, and 40% reduction in car dependency for residents",
  },
  {
    id: "public-square-renovation",
    title: "Historic Public Square Renovation",
    category: "Heritage & Public Space",
    description: "Restoration and modernization of a historic civic square maintaining architectural integrity",
    coverImage: "/historic-plaza-renovation.jpg",
    year: "2022",
    location: "Downtown Historic District",
    scope: "Concept Design, Implementation Planning",
    details:
      "Sensitive renovation of a 19th-century public square integrating contemporary amenities while preserving historic character.",
    images: ["/historic-square-renovation-before-after.jpg", "/public-plaza-gathering-space-design.jpg", "/heritage-conservation-public-space.jpg"],
    challenge:
      "Modernizing aging infrastructure and programming while respecting architectural heritage and community cultural significance",
    solution:
      "Implemented phased restoration approach with temporary events programming, community consultations, and sustainable infrastructure upgrades",
    outcome:
      "Fully restored historic plaza with year-round programming hosting 200+ annual events and 50,000+ annual visitors",
  },
  {
    id: "sustainable-neighborhoods",
    title: "Sustainable Neighborhood Framework",
    category: "Sustainability & Planning",
    description: "Comprehensive framework for retrofitting existing neighborhoods toward sustainability goals",
    coverImage: "/sustainable-green-neighborhood-planning.jpg",
    year: "2022",
    location: "Multiple Urban Zones",
    scope: "Strategic Framework, Design Guidelines",
    details:
      "Development of a replicable urban design framework for converting conventional neighborhoods into sustainable, climate-resilient communities.",
    images: ["/green-building-urban-design.jpg", "/bicycle-friendly-city-planning.jpg", "/placeholder.svg?height=600&width=800"],
    challenge:
      "Creating scalable sustainability solutions applicable to diverse urban contexts with varying existing conditions",
    solution:
      "Established modular design framework adaptable to different neighborhood types with focus on green infrastructure, mobility, and mixed-use integration",
    outcome:
      "Framework adopted by three cities, projected to reduce urban carbon emissions by 25% at full implementation",
  },
]
