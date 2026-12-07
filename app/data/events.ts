import type { Event } from "@/types";

export const events: Event[] = [
  // ─── UPCOMING (edit this one whenever details change) ───────────
  {
    id: "build-beyond-session-3-2026",
    slug: "build-beyond-session-3-2026",
    title: "BUILD BEYOND: Session 3",
    date: "2026-12-12",
    time: "9:00 AM – 5:00 PM",
    location: "Webex (Online)",
    type: "Workshop",
    status: "upcoming",
    description:
      "The final online training session of the AWS SBG USM × Exabytes programme, leading into the on-site hackathon on 19 December 2026.",
    tags: ["Exabytes", "Training", "Hackathon"],
    registrationUrl:
      "https://www.meetup.com/aws-sbg-at-universiti-sains-malaysia-gelugor-campus/",
  },

  // ─── PAST 2026 ──────────────────────────────────────────────────
  {
    id: "build-beyond-session-2-2026",
    slug: "build-beyond-session-2-2026",
    title: "BUILD BEYOND: Session 2 — AWS Academy Cloud Architecting",
    date: "2026-11-28",
    time: "9:00 AM – 5:00 PM",
    location: "Webex (Online)",
    type: "Workshop",
    status: "past",
    description:
      "Session 2 of the Exabytes training programme. Covered networking, monitoring and high availability, Amazon RDS and DynamoDB, encryption, CloudFront, and CloudFormation.",
    attendeeCount: 55,
    tags: ["Exabytes", "RDS", "CloudFormation"],
  },
  {
    id: "cloud-training-to-career-2026",
    slug: "cloud-training-to-career-2026",
    title: "From Cloud Training to Your First Cloud Career with Exabytes",
    date: "2026-11-21",
    location: "Webex (Online)",
    type: "Workshop",
    status: "past",
    description:
      "Kickoff of the AWS SBG USM × Exabytes programme: three online talks led by Exabytes engineers, plus an on-site hackathon, all free for students.",
    attendeeCount: 131,
    tags: ["Exabytes", "AWS Fundamentals", "Careers"],
  },
 
  {
    id: "kickstart-2026",
    slug: "kickstart-2026",
    title: "AWS SBG KickStart 2026",
    date: "2026-09-27",
    location: "School of Computer Sciences, USM",
    type: "Kickstart",
    status: "past",
    description:
      "Ready to kickstart your AWS journey but not sure where to begin? Say less, we've got you!",
    attendeeCount: 275,
    tags: ["AWS"],
  },

  // ─── PAST 2025 ──────────────────────────────────────────────────
   {
    id: "agentic-ai-vibe-coding-2026",
    slug: "agentic-ai-vibe-coding-2026",
    title: "Agentic AI Vibe Coding with Kiro Session",
    date: "2026-04-04",
    yearGroup: "2025",   // ← add this line
    time: "10:30 AM – 12:30 PM",
    location: "Webex, USM",
    type: "Talk",
    status: "past",
    description:
      "Curious about AI that can code, plan, and build? We explored the power of agentic development with Kiro.",
    attendeeCount: 122,
    tags: ["GenAI", "Kiro Agent", "Builders"],
  },
  {
    id: "aws-essentials-student-projects-2025",
    slug: "aws-essentials-student-projects-2025",
    title: "AWS Essentials for Student Projects: From Zero to Deployed",
    date: "2025-12-29",
    time: "5:30 PM – 7:30 PM",
    location: "CS School Lab 4, USM",
    type: "Workshop",
    status: "past",
    description:
      "A hands-on AWS session building and deploying with EC2, S3, Lambda and IoT Core, with guided training and free sandbox accounts.",
    attendeeCount: 77,
    tags: ["Hands-on", "Lambda", "EC2", "Deploy"],
  },
  {
    id: "fireside-chat-aws-community-hero-2025",
    slug: "fireside-chat-aws-community-hero-2025",
    title: "Fireside Chat with AWS Community Hero & Builders",
    date: "2025-11-08",
    time: "6:00 AM – 7:45 AM",
    location: "Webex, USM",
    type: "Builder Session",
    status: "past",
    description:
      "A fireside chat with an AWS Community Hero and Builders, sharing practical insights on building with AWS services.",
    attendeeCount: 73,
    tags: ["Serverless", "Portfolio", "Community"],
  },
  {
    id: "aws-cloud-club-introductory-2025",
    slug: "aws-cloud-club-introductory-2025",
    title: "AWS Cloud Club USM Introductory Event",
    date: "2025-03-08",
    time: "4:00 PM – 5:30 PM",
    location: "Webex, USM",
    type: "Kickstart",
    status: "past",
    description:
      "A beginner-friendly session packed with insights and expert advice for anyone curious about cloud computing.",
    attendeeCount: 59,
    tags: ["Cloud", "Beginner", "AWS"],
  },
];