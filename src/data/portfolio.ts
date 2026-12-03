export interface ProjectLink {
  githubUrl: string;
  liveDemoUrl?: string;
  caseStudySlug: string;
  caseStudyAvailable: boolean;
}

export interface FeaturedProject extends ProjectLink {
  id: string;
  title: string;
  category: string;
  summary: string;
  attribution?: string;
  highlightMetric: string;
  tags: string[];
  isLead?: boolean;
}

export interface AutonomousProject extends ProjectLink {
  id: string;
  title: string;
  category: string;
  summary: string;
  attribution: string;
  tags: string[];
}

export interface AdditionalProject {
  id: string;
  title: string;
  badge: string;
  summary: string;
  githubUrl: string;
  liveDemoUrl?: string;
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  evidenceNote: string;
  skills: string[];
}

export const RESEARCH_SPOTLIGHT = {
  id: 'hyperspectral-sr',
  eyebrow: 'Flagship Research Spotlight · Hyperspectral Image Super-Resolution',
  title: 'SDANet & RegionalDSCA — Spatially Aware Dynamic Sparsity',
  summary:
    'Investigates whether 2×2 quadrant-partitioned dynamic sparse channel attention (RegionalDSCA / SDANET_SADS) improves Chikusei ×4 hyperspectral super-resolution over the global SDANet baseline. Evaluated under strict checkpoint-matched 66K EMA controls (3.09M parameters) alongside post-hoc regional fusion experiments. Rather than claiming an artificial headline gain, the contribution focuses on controlled spatial-spectral evaluation and honest comparison against matched baselines.',
  attribution: 'Built on the oucailab/SDANet (IEEE GRSL 2026) codebase; experiments in research-sads and matched-66K analysis.',
  caseStudySlug: '/research/hyperspectral-sr',
  caseStudyAvailable: true,
  githubUrl: 'https://github.com/hemanth-sai-2203/SDANet',
  metrics: [
    { label: 'Global SDANet (66K EMA)', value: '40.314650 dB MPSNR', tone: 'neutral' as const },
    { label: 'Regional SADS (66K EMA)', value: '40.313355 dB MPSNR', tone: 'jade' as const },
    { label: 'Matched Difference', value: '-0.001295 dB', tone: 'amber' as const },
    { label: 'Protocol', value: 'Chikusei ×4 · 4 Tiles · 0.9440 SSIM', tone: 'neutral' as const },
  ],
  tags: ['PyTorch', 'BasicSR', 'Hyperspectral SR', 'Dynamic Sparsity', 'Chikusei ×4'],
} as const;

export const FEATURED_ENGINEERING_PROJECTS: FeaturedProject[] = [
  {
    id: 'ap-gov-finance-intel',
    title: 'AP Government Public Finance Intelligence Platform',
    category: 'Evidence-Grounded Hybrid RAG + SQL',
    summary:
      'Queries multi-year Andhra Pradesh Finance publications and budget allocations with source-page citations across 65,653 Weaviate hybrid vectors and deterministic PostgreSQL SQL guards that prevent macro/department double-counting. FastAPI routes queries deterministically across SQL and hybrid search with automatic PostgreSQL fallback before Gemini synthesis.',
    highlightMetric: '65,653 Vectors · 100% Hit@5 · Live on Render',
    tags: ['FastAPI', 'Weaviate', 'PostgreSQL', 'Gemini API', 'Hybrid RAG'],
    githubUrl: 'https://github.com/hemanth-sai-2203/ap-gov-finance-intel',
    liveDemoUrl: 'https://ap-gov-finance-intel.onrender.com',
    caseStudySlug: '/projects/ap-gov-finance-intel',
    caseStudyAvailable: true,
    isLead: true,
  },
  {
    id: 'energysense-india',
    title: 'EnergySense India',
    category: 'Time-Series Forecasting & Grid Observatory',
    summary:
      'Synthesizes 3,900 daily Grid-India telemetry records (2013–2024), 32,072 state-day observations, and 83 months of fuel-mix data in a zero-external-dependency SQLite + Python 3.12 stdlib observatory. Enforces strict chronological Train → Validation → Holdout splits to reach 1.45%–1.46% Day-1 MAPE (63.36–63.54 MU) with a Day-7 Seasonal-Naive switch.',
    highlightMetric: '1.45%–1.46% Day-1 MAPE · Stdlib Serving · Live on Render',
    tags: ['Python', 'SQLite', 'Ridge Regression', 'JavaScript Canvas', 'Docker'],
    githubUrl: 'https://github.com/hemanth-sai-2203/energySense',
    liveDemoUrl: 'https://energysense-india.onrender.com/',
    caseStudySlug: '/projects/energysense-india',
    caseStudyAvailable: true,
  },
  {
    id: 'telugu-nlp-assistant',
    title: 'Telugu NLP Document Writer Assistant',
    category: 'Low-Resource Indic NLP · Team Project',
    summary:
      'Collaborative writing suite built over a 1.25M-pair Telugu correction dataset spanning sentence completion, spell correction, and grammar checking. My modules covered corpus collection/curation and a hybrid spell corrector combining prefix-bucketed Levenshtein edit distance with a BiLSTM Seq2Seq + Luong attention model.',
    attribution: '4-member IIIT Sri City team (fork of BhanuPanuganti/Telugu-Document-Writer-Assistant).',
    highlightMetric: '1.25M Error Pairs · 103-Char Vocab · BiLSTM + Levenshtein',
    tags: ['TensorFlow', 'BiLSTM Seq2Seq', 'Luong Attention', 'Levenshtein', 'Telugu NLP'],
    githubUrl: 'https://github.com/hemanth-sai-2203/Telugu-Document-Writer-Assistant',
    caseStudySlug: '/projects/telugu-nlp-assistant',
    caseStudyAvailable: true,
  },
];

export const AUTONOMOUS_SYSTEMS_PROJECTS: AutonomousProject[] = [
  {
    id: 'darkir-low-light',
    title: 'Task-Aware Low-Light Image Restoration (DarkIR)',
    category: 'Perception-Aware Restoration · Research Study',
    summary:
      'Fine-tuned the 3.32M-parameter DarkIR CNN restoration backbone on LOL-Blur with frozen ExDark Faster R-CNN feature supervision (task_weight=0.1) alongside pixel/perceptual losses. Transform-matched ResNet-50 FPN COCO evaluation up to 50K iterations showed perceptual restoration did not improve downstream ExDark detection over raw low-light inputs (mAP 0.534–0.536 vs 0.584 Val; 0.250 vs 0.280 Test).',
    attribution: 'Built on cidautai/DarkIR (CVPR 2025); includes collaborative per-class reconciliation.',
    tags: ['PyTorch', 'DarkIR', 'ExDark', 'Faster R-CNN', 'Computer Vision'],
    githubUrl: 'https://github.com/hemanth-sai-2203/DarkIR',
    caseStudySlug: '/research/darkir-low-light',
    caseStudyAvailable: true,
  },
  {
    id: 'gps-denied-localization',
    title: 'GPS-Denied Vehicle Localization',
    category: 'State Estimation & Adaptive RL · CARLA 0.9.15',
    summary:
      'Four-stage cascaded localization stack for ~300-step highway tunnel outages in CARLA Town04: Physics-Aware LSTM IMU bias cleaning, 5-state EKF fusion (with corrected covariance scaling), Error-State LSTM drift compensation, and PPO RL for online Q/R covariance tuning. Verified across 5/5 EKF self-tests in code; final quantitative run CSVs are not committed in the public repository.',
    attribution: 'Co-authored with Srinivasa Rao Komanna; supervised by Dr. Pavan Kumar B N (IIIT Sri City).',
    tags: ['PyTorch', 'EKF / AUKF', 'LSTM', 'PPO RL', 'CARLA 0.9.15'],
    githubUrl: 'https://github.com/hemanth-sai-2203/rl-adaptive-ekf-lstm-localization-gps-denied-carla',
    caseStudySlug: '/research/gps-denied-localization',
    caseStudyAvailable: true,
  },
];

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [
  {
    id: 'ra-asf',
    title: 'Risk-Aware Autonomous Sensor Fusion (RA-ASF)',
    badge: 'Team Research Prototype · Limitations Apply',
    summary:
      '3-author CARLA 0.9.16 prototype fusing Camera, LiDAR, and Radar into an S.D.T uncertainty score to scale speed via risk-aware PID; currently uses ground-truth detection proxies in the live loop with M3 LiDAR+Radar matching unimplemented.',
    githubUrl: 'https://github.com/hemanth-sai-2203/Risk-aware_adaptive_sensor_fusion_for_adverse_weather_autonomous_navigation',
    tags: ['CARLA 0.9.16', 'OpenCV', 'LiDAR / Radar'],
  },
  {
    id: 'ai-news-intelligence',
    title: 'AI News Intelligence',
    badge: 'Deployed Streamlit App',
    summary:
      'Real-time news aggregation dashboard combining GNews/RSS feeds, VADER sentiment classification, heuristic misinformation risk scoring, and interactive Plotly charts.',
    githubUrl: 'https://github.com/hemanth-sai-2203/ai-news-intelligence',
    liveDemoUrl: 'https://ai-news-intelligence-5old.onrender.com',
    tags: ['Streamlit', 'NLTK VADER', 'Plotly'],
  },
  {
    id: 'credit-card-fraud',
    title: 'Credit Card Fraud Detection',
    badge: 'Imbalanced Classification',
    summary:
      'Evaluated Logistic Regression, Random Forest, XGBoost, and RBF SVM across 284,807 PCA-anonymized transactions (0.17% fraud) using training-only SMOTE resampling and ROC/PR diagnostics.',
    githubUrl: 'https://github.com/hemanth-sai-2203/credit_card_fraud_detection',
    tags: ['Scikit-learn', 'XGBoost', 'SMOTE'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming & Software Engineering',
    evidenceNote: 'Core implementation languages across ML pipelines, DSA prep, database querying, and interactive frontends.',
    skills: ['Python', 'Java', 'C', 'SQL', 'TypeScript / JavaScript'],
  },
  {
    id: 'ml-ds',
    title: 'Machine Learning & Data Science',
    evidenceNote: 'Deep learning vision/sequence models, state estimation, reinforcement learning, and leakage-safe forecasting.',
    skills: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'NumPy',
      'Pandas',
      'Computer Vision',
      'Time-Series Forecasting',
      'Reinforcement Learning',
      'EKF / Sensor Fusion',
    ],
  },
  {
    id: 'genai-nlp',
    title: 'GenAI, NLP & Retrieval',
    evidenceNote: 'Hybrid vector/lexical retrieval pipelines, bilingual PDF ingestion, and low-resource Telugu sequence models.',
    skills: ['RAG', 'Weaviate', 'Dense Retrieval / BM25', 'BGE Embeddings', 'Telugu NLP', 'Gemini API'],
  },
  {
    id: 'deployment',
    title: 'Data Engineering & Deployment',
    evidenceNote: 'Relational storage, containerized backend APIs, analytical dashboards, and cloud static/web hosting.',
    skills: ['SQLite', 'PostgreSQL', 'Streamlit', 'FastAPI', 'Git / GitHub', 'Docker', 'Vercel / Render'],
  },
];

export const ABOUT_INFO = {
  intro:
    'I am an Artificial Intelligence and Data Science undergraduate at IIIT Sri City focused on building research-grounded deep learning systems and evidence-backed AI applications.',
  researchInterests:
    'Hyperspectral image super-resolution, task-aware low-light perception, uncertainty-aware state estimation, and controlled experimental evaluation against matched baselines.',
  engineeringInterests:
    'Hybrid RAG + SQL retrieval architectures with verifiable source provenance, leakage-free time-series forecasting pipelines, and lightweight containerized deployments.',
  coursework: [
    'Data Structures & Algorithms',
    'Database Systems',
    'Object-Oriented Programming',
    'Machine Learning',
    'Statistical Methods for Data Science',
  ],
} as const;
