export const categories = [
  {
    id: "meetings",
    label: "Meetings",
    icon: "🤝",
    color: "#e74c3c",
    description: "Team syncs, 1:1s, and project reviews",
  },
  {
    id: "workshops",
    label: "Workshops",
    icon: "🛠️",
    color: "#e67e22",
    description: "Hands-on learning and skill-building sessions",
  },
  {
    id: "seminars",
    label: "Seminars",
    icon: "🎓",
    color: "#2ecc71",
    description: "Expert-led talks and knowledge sessions",
  },
  {
    id: "personal",
    label: "Personal Events",
    icon: "⭐",
    color: "#9b59b6",
    description: "Birthdays, reminders, and personal milestones",
  },
];
 
export const events = [
  // ---- MEETINGS ----
  {
    id: 1,
    category: "meetings",
    title: "Q3 Product Roadmap Review",
    date: "2025-07-10",
    time: "10:00 AM",
    location: "Conference Room A, HQ",
    organizer: "Sarah Mitchell",
    shortDescription: "Quarterly review of product goals, priorities, and sprint planning.",
    fullDescription:
      "This session will cover all Q3 product milestones achieved so far, review pending backlog items, align on Q4 priorities, and finalize the sprint plan for the next 6 weeks. All product and engineering leads are expected to attend with updated status reports. Please come prepared with your team's velocity metrics and blockers.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80",
  },
  {
    id: 2,
    category: "meetings",
    title: "Design Sync — Mobile Redesign",
    date: "2025-07-14",
    time: "2:00 PM",
    location: "Zoom (Link in invite)",
    organizer: "Priya Nair",
    shortDescription: "Weekly design sync to align on mobile UI changes and feedback.",
    fullDescription:
      "We'll walk through the latest Figma prototypes for the mobile app redesign, gather feedback from stakeholders, and finalize the component library updates. This is a critical sync before dev handoff scheduled for end of month. Bring your review comments and be ready to vote on the final nav pattern.",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80",
  },
  {
    id: 3,
    category: "meetings",
    title: "Client Onboarding Call — Apex Corp",
    date: "2025-07-18",
    time: "11:30 AM",
    location: "Google Meet",
    organizer: "James Thornton",
    shortDescription: "Kickoff call with new client Apex Corp to align on project scope.",
    fullDescription:
      "This is the official onboarding call for Apex Corp, our newest enterprise client. We'll cover the project scope, timeline, team introductions, communication norms, and tool access setup. The client's CTO and project lead will be on the call. Please review the proposal doc beforehand and prepare a 5-minute intro for your team.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80",
  },
 
  // ---- WORKSHOPS ----
  {
    id: 4,
    category: "workshops",
    title: "React Fundamentals Bootcamp",
    date: "2025-07-12",
    time: "9:00 AM",
    location: "Lab 3, Tech Building",
    organizer: "Dr. Anil Kumar",
    shortDescription: "Full-day hands-on workshop covering core React concepts for beginners.",
    fullDescription:
      "This beginner-friendly bootcamp will cover JSX, functional components, props, state management with useState, side effects with useEffect, and basic React Router. Participants will build a mini project by end of day. Bring your laptop with Node.js installed. No prior React experience needed — just basic JavaScript knowledge.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80",
  },
  {
    id: 5,
    category: "workshops",
    title: "Data Visualization with D3.js",
    date: "2025-07-22",
    time: "1:00 PM",
    location: "Innovation Hub, Floor 2",
    organizer: "Meera Iyer",
    shortDescription: "Interactive workshop on creating powerful charts and graphs with D3.",
    fullDescription:
      "Learn how to turn raw datasets into interactive, animated visualizations using D3.js. This workshop covers SVG basics, scales and axes, bar charts, line graphs, and interactive tooltips. Intermediate JavaScript knowledge required. Participants are encouraged to bring their own datasets to work on during the hands-on sessions.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  },
 
  // ---- SEMINARS ----
  {
    id: 6,
    category: "seminars",
    title: "Future of AI in Healthcare",
    date: "2025-07-08",
    time: "3:00 PM",
    location: "Auditorium B",
    organizer: "Prof. Ramesh Gupta",
    shortDescription: "Expert seminar on AI's transformative role in modern medicine.",
    fullDescription:
      "This seminar brings together leading researchers and practitioners to discuss how artificial intelligence is reshaping diagnostics, drug discovery, patient care, and hospital operations. Topics include machine learning in radiology, NLP for medical records, ethical AI guidelines, and real-world case studies. Open to all students, faculty, and healthcare professionals.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
  },
  {
    id: 7,
    category: "seminars",
    title: "Cybersecurity in the Post-Quantum Era",
    date: "2025-07-25",
    time: "11:00 AM",
    location: "CS Dept. Seminar Hall",
    organizer: "Dr. Lakshmi Venkat",
    shortDescription: "Deep dive into quantum computing threats and next-gen encryption.",
    fullDescription:
      "As quantum computing edges closer to practical reality, traditional encryption standards face existential threats. This seminar examines post-quantum cryptography standards (NIST PQC), quantum key distribution, and what organizations need to do today to prepare for tomorrow's risks. Recommended for security professionals, researchers, and CS students.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80",
  },
 
  // ---- PERSONAL EVENTS ----
  {
    id: 8,
    category: "personal",
    title: "Arjun's Birthday Celebration 🎂",
    date: "2025-07-15",
    time: "7:00 PM",
    location: "The Terrace Bistro, Banjara Hills",
    organizer: "Neha Sharma",
    shortDescription: "Surprise birthday dinner for Arjun — don't spoil it!",
    fullDescription:
      "We're throwing a surprise birthday bash for Arjun at The Terrace Bistro! The plan is to gather everyone by 6:45 PM so we're all set before Arjun arrives at 7. There will be a 3-course dinner, a custom cake, and a short photo slideshow. Gift contributions are pooled — please Venmo Neha by July 13th. Dress: Smart Casual.",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&q=80",
  },
  {
    id: 9,
    category: "personal",
    title: "Annual Health Checkup",
    date: "2025-07-20",
    time: "8:30 AM",
    location: "Apollo Clinic, Jubilee Hills",
    organizer: "Self",
    shortDescription: "Yearly full-body health screening and blood work appointment.",
    fullDescription:
      "Annual full-body health checkup including blood panel (CBC, lipid, thyroid, blood sugar), BP monitoring, eye test, and consultation with the GP. Fasting required from 10 PM the night before. Carry your previous year's reports. The appointment is expected to take approximately 3 hours including wait time.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80",
  },
  {
    id: 10,
    category: "personal",
    title: "Family Reunion Picnic",
    date: "2025-07-27",
    time: "10:00 AM",
    location: "KBR National Park, Hyderabad",
    organizer: "Uncle Vikram",
    shortDescription: "Annual family gathering — food, games, and good vibes at KBR Park.",
    fullDescription:
      "The annual family reunion is back! We'll be at the main lawn of KBR Park for a full day of fun. Activities include cricket, badminton, a treasure hunt for kids, and a potluck lunch. Each family is assigned a dish — check the WhatsApp group for your assignment. Bring blankets, sunscreen, and your best spirits!",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80",
  },
];