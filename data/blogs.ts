export const BLOG_TYPES = ['Press', 'Updates', 'Guides'] as const;

export type BlogType = (typeof BLOG_TYPES)[number];

export type Blog = {
  slug: string;
  type: BlogType;
  category: string;
  title: string;
  /** ISO date, e.g. "2026-07-10". */
  publishedAt: string;
  readTime: string;
  image: string;
  imageAlt: string;
};

const MOUNTAIN_IMAGE = {
  image: '/images/blogs/mountain-team.png',
  imageAlt: 'Three hikers celebrating on a rocky ridge below snowy mountains',
};

// Newest first: the first entry is shown as the featured blog.
// Placeholder entries until the real articles are ready.
export const blogs: Blog[] = [
  {
    slug: 'streaming-nepali-speech-recognition',
    type: 'Updates',
    category: 'Speech and Voice',
    title: 'Streaming Nepali Speech Recognition with Cache-Aware Conformers',
    publishedAt: '2026-07-10',
    readTime: '4 min read',
    image: '/images/blogs/streaming-nepali-speech-recognition.png',
    imageAlt: 'A person in profile looking towards a softly lit window',
  },
  {
    slug: 'cross-lingual-transfer-himalayan-dialects',
    type: 'Updates',
    category: 'Speech and Voice',
    title: 'Cross-Lingual Transfer for Low-Resource Himalayan Dialects',
    publishedAt: '2026-07-02',
    readTime: '6 min read',
    ...MOUNTAIN_IMAGE,
  },
  {
    slug: 'deepfusion-opens-kathmandu-research-lab',
    type: 'Press',
    category: 'Company',
    title: 'DeepFusion AI Labs Opens a New Research Lab in Kathmandu',
    publishedAt: '2026-06-24',
    readTime: '3 min read',
    ...MOUNTAIN_IMAGE,
  },
  {
    slug: 'fine-tuning-asr-on-small-datasets',
    type: 'Guides',
    category: 'Speech and Voice',
    title: 'A Practical Guide to Fine-Tuning ASR Models on Small Datasets',
    publishedAt: '2026-06-15',
    readTime: '9 min read',
    ...MOUNTAIN_IMAGE,
  },
  {
    slug: 'on-device-wake-word-detection',
    type: 'Updates',
    category: 'Edge AI',
    title: 'On-Device Wake-Word Detection Under 50KB',
    publishedAt: '2026-06-03',
    readTime: '5 min read',
    ...MOUNTAIN_IMAGE,
  },
  {
    slug: 'deepfusion-partners-with-universities',
    type: 'Press',
    category: 'Company',
    title: 'DeepFusion Partners with Universities on Open Speech Datasets',
    publishedAt: '2026-05-21',
    readTime: '3 min read',
    ...MOUNTAIN_IMAGE,
  },
  {
    slug: 'quantizing-models-for-microcontrollers',
    type: 'Guides',
    category: 'Edge AI',
    title: 'Quantizing Models for Microcontroller-Class Hardware',
    publishedAt: '2026-05-08',
    readTime: '8 min read',
    ...MOUNTAIN_IMAGE,
  },
  {
    slug: 'multimodal-grounding-for-low-bandwidth',
    type: 'Updates',
    category: 'Multimodal',
    title: 'Multimodal Grounding for Low-Bandwidth Environments',
    publishedAt: '2026-04-27',
    readTime: '6 min read',
    ...MOUNTAIN_IMAGE,
  },
  {
    slug: 'building-a-consented-speech-corpus',
    type: 'Guides',
    category: 'Speech and Voice',
    title: 'Building a Consented Speech Corpus with Local Communities',
    publishedAt: '2026-04-12',
    readTime: '7 min read',
    ...MOUNTAIN_IMAGE,
  },
  {
    slug: 'deepfusion-at-interspeech-2026',
    type: 'Press',
    category: 'Research',
    title: 'DeepFusion Research Accepted at Interspeech 2026',
    publishedAt: '2026-03-30',
    readTime: '2 min read',
    ...MOUNTAIN_IMAGE,
  },
  {
    slug: 'parameter-efficient-fine-tuning',
    type: 'Updates',
    category: 'Model Efficiency',
    title: 'Parameter-Efficient Fine-Tuning Without the Accuracy Loss',
    publishedAt: '2026-03-14',
    readTime: '5 min read',
    ...MOUNTAIN_IMAGE,
  },
];
