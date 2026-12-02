export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  brand: 'H·M',
  name: 'Hemanth Sai Machireddy',
  title: 'Hemanth Sai Machireddy — AI & Data Science Portfolio',
  description:
    'Portfolio of Hemanth Sai Machireddy, B.Tech AI & Data Science undergraduate at IIIT Sri City working on deep learning research, evidence-grounded AI systems, and data-driven applications.',
  siteUrl: 'https://e-portfolio-website-five.vercel.app',
  canonicalUrl: 'https://e-portfolio-website-five.vercel.app/',
  ogImagePath: '/og-image.png',
  eyebrow: 'B.TECH AI & DATA SCIENCE · IIIT SRI CITY (2027)',
  headline: 'Deep learning research, evidence-grounded AI & data systems.',
  intro: [
    'AI & Data Science undergraduate at IIIT Sri City working on deep learning research, evidence-grounded AI systems, and data-driven applications.',
    'Focused on controlled experimental evaluation, hybrid retrieval architectures, and reproducible machine learning pipelines.',
  ],
  education: {
    institution: 'Indian Institute of Information Technology, Sri City',
    shortInstitution: 'IIIT Sri City',
    degree: 'B.Tech in Artificial Intelligence and Data Science',
    period: '2023–2027',
    cgpa: '8.24/10',
  },
  contact: {
    email: 'hemanthsai2203@gmail.com',
    github: 'https://github.com/hemanth-sai-2203',
    linkedin: 'https://www.linkedin.com/in/hemanth-sai-machireddy-a1b192381',
  },
  resume: {
    filename: 'Hemanth_Sai_Machireddy_Resume.pdf',
    publicPath: '/Hemanth_Sai_Machireddy_Resume.pdf',
    isAvailable: false,
    statusNote: 'Updated placement resume PDF pending verification.',
  },
  navItems: [
    { label: 'Research', href: '/#research' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Skills', href: '/#skills' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
  ] satisfies NavItem[],
} as const;
