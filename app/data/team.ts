import type { TeamMember } from "@/types";

export const teamMembers2025: TeamMember[] = [
    // ─── Captains ───────────────────────────────
  {
    id: "captain-1",
    name: "Loo Chi Hao",
    role: "Leader",
    batch: "2025/2026",
    school: "School of Computer Sciences",
    photo: "/images/Chi-hao.png",
    linkedin: "https://www.linkedin.com/in/loochihao/",
    github: "https://github.com/haocloo",
    isLead: true,
  },
  {
    id: "captain-2",
    name: "Koay Chun Keat",
    role: "Leader",
    batch: "2025/2026",
    school: "School of Computer Sciences",
    photo: "/images/chun-keat.png",
    linkedin: "https://www.linkedin.com/in/koaychunkeat/",
    github: "https://github.com/koayck",

    isLead: true,
  },

  // ─── Creative Media ─────────────────────────
  {
    id: "creative-1",
    name: "Arissa",
    role: "Co-Lead, Creative Media",
    batch: "2025/2026",
    school: "School of Computer Sciences",
    photo: "/images/Arissa.jpg",
    linkedin: "https://www.linkedin.com/in/arissa-ehsing/",
    github: "https://github.com",

  },
  {
    id: "creative-2",
    name: "Najihah Hanani",
    role: "Lead, Creative Media",
    batch: "2025/2026",
    school: "School of Computer Sciences",
    photo: "/images/najihah-hanani.png",
    linkedin: "https://www.linkedin.com/in/njihahhnani/",
    github: "https://github.com/njihahhnani",

  },
  {
    id: "creative-3",
    name: "Faadhil Mohiadeen",
    role: "Co-Lead, Creative Media",
    batch: "2025/2026",
    school: "School of Computer Sciences",
    photo: "/images/Faadhil.jpeg",
    linkedin: "https://www.linkedin.com/in/faadhil-mohiadeen-a57076373/",
    github: "https://github.com/Faadhil2024",
  },

  // ─── Event Management ───────────────────────
  {
    id: "events-1",
    name: "Ivan Tham",
    role: "Lead, Events",
    batch: "2025/2026",
    school: "School of Computer Sciences",
    photo: "/images/Ivan Tham.jpg",
    linkedin: "https://www.linkedin.com/in/ivan-tham-aa159b298/",
    github: "https://github.com",
  },
  {
    id: "events-2",
    name: "Lim Zhe",
    role: "Co-Lead Events",
    batch: "2025/2026",
    school: "School of Computer Sciences",
    photo: "/images/lim-zhe.jpg",
    linkedin: "https://www.linkedin.com/in/wunlimzhe/",
    github: "https://github.com",
  },
];

// ─── 2026 TEAM ──────────────────────────────────────────────────
// Layout: 1 Captain, 2 Events, 3 Creative
// Photos: add `photo: "/images/Name.png"` once you have the file.
// Until then the card shows the member's initials.
export const team2026 = {
  captains: [
    {
      id: "captain-2026",
      name: "Faadhil Mohiadeen",
      role: "Captain",
      batch: "2026",
      school: "School of Computer Sciences",
      photo: "/images/Faadhil.jpeg",
      linkedin: "https://www.linkedin.com/in/faadhil-mohiadeen-a57076373/",
      github: "https://github.com/Faadhil2024",
      isLead: true,
    },
  ] as TeamMember[],

  events: [
    {
      id: "events-lead-2026",
      name: "Nur Sabrina binti Sabri",
      role: "Events Lead",
      batch: "2026",
      school: "School of Computer Sciences",
      photo: "/images/SABRINA_PROFaws.jpg",
      linkedin: "https://www.linkedin.com/in/nur-sabrina-sabri-1166612a2/",
    },
    {
      id: "events-colead-2026",
      name: "Muhammad Hafizuddin",
      role: "Events Co-Lead",
      batch: "2026",
      school: "School of Computer Sciences",
      photo: "/images/Hafizaws.jpg",
      linkedin: "https://linkedin.com",
    },
  ] as TeamMember[],

  creative: [
    {
      id: "creative-lead-2026",
      name: "Loh Yi Han",
      role: "Creative Lead",
      batch: "2026",
      school: "School of Computer Sciences",
      photo: "/images/LOH_YI_HAN_AWS.jpg",
      linkedin: "https://www.linkedin.com/in/loh-y-115027297/",
    },
    {
      id: "creative-colead-1-2026",
      name: "Majd Turkmani",
      role: "Creative Co-Lead",
      batch: "2026",
      school: "School of Computer Sciences",
      photo: "/images/Majd_TorkmaniAWS.png",
      linkedin: "https://www.linkedin.com/in/majd-torkmani-65770933a/",
    },
    {
      id: "creative-colead-2-2026",
      name: "Wun Lim Zhe",
      role: "Creative Co-Lead",
      batch: "2026",
      school: "School of Computer Sciences",
      photo: "/images/lim-zhe.jpg",
      linkedin: "https://www.linkedin.com/in/wunlimzhe/",
    },
  ] as TeamMember[],
};