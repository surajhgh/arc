export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "understanding-anxiety-and-finding-calm",
    title: "Understanding Anxiety and Finding Calm",
    excerpt:
      "Learn how anxiety shows up in everyday life and explore practical, evidence-based strategies to gently reduce its hold.",
    date: "2025-01-05",
    readingTime: "6 min read",
    content: [
      "Anxiety is a natural human response designed to protect us from perceived threats. It becomes difficult when it stops being protective and starts limiting how we live, work, and relate to others.",
      "Many people describe their anxiety as a constant sense of \"what if\" – a busy mind that rarely rests. You might notice racing thoughts, trouble sleeping, a tight chest, or a tendency to overthink every decision.",
      "In therapy, we begin by understanding your anxiety with compassion rather than judgment. We explore triggers, patterns of thinking, and the ways your body responds to stress.",
      "Evidence-based approaches such as Cognitive Behavioural Therapy (CBT), grounding techniques, and gentle exposure can help you gradually reclaim a sense of calm and agency.",
      "Over time, the goal is not to remove anxiety entirely, but to build a steadier inner foundation so that anxious thoughts no longer control your choices or define your self-worth.",
    ],
  },
  {
    slug: "small-steps-for-emotional-well-being",
    title: "Small Steps for Emotional Well-Being",
    excerpt:
      "Emotional well-being is not a destination but an ongoing relationship with yourself. Small, consistent steps can create meaningful change.",
    date: "2025-02-02",
    readingTime: "5 min read",
    content: [
      "Many people believe that emotional well-being requires dramatic changes. In reality, it often grows from smaller, sustainable shifts that honour your current capacity.",
      "Simple practices such as checking in with your emotions, naming what you feel, and allowing those feelings without criticism can significantly reduce inner tension.",
      "Therapy provides a safe, confidential space to notice recurring patterns in your relationships, boundaries, and self-talk.",
      "Together, we can design realistic routines that support sleep, movement, connection, and rest – the foundations of emotional health.",
      "When you approach yourself with patience and kindness rather than pressure, you create the conditions in which genuine growth becomes possible.",
    ],
  },
  {
    slug: "healing-from-stress-and-burnout",
    title: "Healing from Stress and Burnout",
    excerpt:
      "Burnout does not happen overnight. It develops quietly as we ignore our limits. Recognising the signs early allows room for healing.",
    date: "2025-03-10",
    readingTime: "7 min read",
    content: [
      "Chronic stress can leave you feeling exhausted, disconnected, and unable to enjoy the parts of life that once mattered to you.",
      "Burnout often shows up as emotional numbness, irritability, reduced concentration, and a sense of being on autopilot.",
      "In therapy, we explore the expectations, roles, and responsibilities that contribute to your stress, as well as the beliefs that make it hard to rest or ask for support.",
      "We work collaboratively to create healthier boundaries, deepen self-care practices, and gently rebuild your energy.",
      "Healing from burnout is not about becoming more productive; it is about restoring your sense of self, dignity, and choice.",
    ],
  },
];

