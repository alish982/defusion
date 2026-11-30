export const BLOG_TYPES = ["Press", "Updates", "Guides"] as const;

export type BlogType = (typeof BLOG_TYPES)[number];

export type BlogSection = {
  id: string;
  title: string;
  paragraphs: string[];
};

export type Blog = {
  slug: string;
  type: BlogType;
  category: string;
  title: string;
  summary: string;
  /** ISO date, e.g. "2026-07-10". */
  publishedAt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  sections?: BlogSection[];
};

const MOUNTAIN_IMAGE = {
  image: "/images/blogs/mountain-team.png",
  imageAlt: "Three hikers celebrating on a rocky ridge below snowy mountains",
};

const DEFAULT_SECTIONS: BlogSection[] = [
  {
    id: "overview",
    title: "Overview",
    paragraphs: [
      "Real-time speech recognition has become table stakes for modern voice interfaces — but for low-resource languages like Nepali, streaming ASR remains a largely unsolved problem. Most published Nepali ASR work focuses on offline, full-utterance transcription, where the model can see the entire audio clip before producing a transcript.",
      "Deploying models in production requires balancing latency, memory footprint, and accuracy across real-world acoustic conditions rather than clean benchmark splits alone.",
    ],
  },
  {
    id: "key-takeaways",
    title: "Key takeaways",
    paragraphs: [
      "Streaming architectures, careful data curation, and hardware-aware optimization work together when building reliable systems for low-resource and edge environments.",
      "We continue to iterate on open benchmarks, community consent practices, and practical tooling for teams building voice and multimodal AI.",
    ],
  },
];

export const blogs: Blog[] = [
  {
    slug: "streaming-nepali-speech-recognition",
    type: "Updates",
    category: "Speech and Voice",
    title: "Streaming Nepali Speech Recognition with Cache-Aware Conformers",
    summary:
      "A low-latency streaming ASR architecture for Nepali using cache-aware Conformer encoders.",
    publishedAt: "2026-07-10",
    readTime: "4 min read",
    image: "/images/blogs/streaming-nepali-speech-recognition.png",
    imageAlt: "A person in profile looking towards a softly lit window",
    sections: [
      {
        id: "introduction",
        title: "Introduction",
        paragraphs: [
          "Real-time speech recognition has become table stakes for modern voice interfaces — but for low-resource languages like Nepali, streaming ASR remains a largely unsolved problem. Most published Nepali ASR work focuses on offline, full-utterance transcription, where the model can see the entire audio clip before producing a transcript.",
        ],
      },
      {
        id: "why-cache-aware-conformers",
        title: "Why cache-aware Conformers",
        paragraphs: [
          "Standard Conformers rely on global or wide attention contexts that recompute activations over overlapping audio chunks during streaming inference.",
          "Cache-aware attention preserves past key, value, and convolutional states across chunks, cutting redundant computation while keeping latency predictable.",
        ],
      },
      {
        id: "architecture-overview",
        title: "Architecture overview",
        paragraphs: [
          "Incoming audio frames are chunked into fixed windows and passed through a streaming Conformer encoder paired with a lightweight decoder.",
          "Cached states carry context forward across boundaries so partial hypotheses stay consistent as new speech arrives.",
        ],
      },
      {
        id: "data-and-training-setup",
        title: "Data and training setup",
        paragraphs: [
          "Training mixes read and conversational Nepali speech alongside targeted augmentation for background noise and variable speaking rates.",
          "We evaluate both streaming word error rate and end-to-end chunk latency to ensure responsiveness on real devices.",
        ],
      },
    ],
  },
  {
    slug: "cross-lingual-transfer-himalayan-dialects",
    type: "Updates",
    category: "Speech and Voice",
    title: "Cross-Lingual Transfer for Low-Resource Himalayan Dialects",
    summary:
      "Adapting multilingual speech representations to Himalayan dialects with limited labeled audio.",
    publishedAt: "2026-07-02",
    readTime: "6 min read",
    ...MOUNTAIN_IMAGE,
    sections: DEFAULT_SECTIONS,
  },
  {
    slug: "deepfusion-opens-kathmandu-research-lab",
    type: "Press",
    category: "Company",
    title: "DeepFusion AI Labs Opens a New Research Lab in Kathmandu",
    summary:
      "DeepFusion AI Labs expands its applied AI and speech research presence in Kathmandu.",
    publishedAt: "2026-06-24",
    readTime: "3 min read",
    ...MOUNTAIN_IMAGE,
    sections: DEFAULT_SECTIONS,
  },
  {
    slug: "fine-tuning-asr-on-small-datasets",
    type: "Guides",
    category: "Speech and Voice",
    title: "A Practical Guide to Fine-Tuning ASR Models on Small Datasets",
    summary:
      "Practical steps for data cleaning, regularization, and evaluation when fine-tuning ASR on small corpora.",
    publishedAt: "2026-06-15",
    readTime: "9 min read",
    ...MOUNTAIN_IMAGE,
    sections: DEFAULT_SECTIONS,
  },
  {
    slug: "on-device-wake-word-detection",
    type: "Updates",
    category: "Edge AI",
    title: "On-Device Wake-Word Detection Under 50KB",
    summary:
      "Compact keyword spotting engineered to stay under 50KB with low false-trigger rates.",
    publishedAt: "2026-06-03",
    readTime: "5 min read",
    ...MOUNTAIN_IMAGE,
    sections: DEFAULT_SECTIONS,
  },
  {
    slug: "deepfusion-partners-with-universities",
    type: "Press",
    category: "Company",
    title: "DeepFusion Partners with Universities on Open Speech Datasets",
    summary:
      "Academic collaborations focused on ethical data collection and reproducible speech benchmarks.",
    publishedAt: "2026-05-21",
    readTime: "3 min read",
    ...MOUNTAIN_IMAGE,
    sections: DEFAULT_SECTIONS,
  },
  {
    slug: "quantizing-models-for-microcontrollers",
    type: "Guides",
    category: "Edge AI",
    title: "Quantizing Models for Microcontroller-Class Hardware",
    summary:
      "Techniques for post-training and quantization-aware training on memory-constrained microcontrollers.",
    publishedAt: "2026-05-08",
    readTime: "8 min read",
    ...MOUNTAIN_IMAGE,
    sections: DEFAULT_SECTIONS,
  },
  {
    slug: "multimodal-grounding-for-low-bandwidth",
    type: "Updates",
    category: "Multimodal",
    title: "Multimodal Grounding for Low-Bandwidth Environments",
    summary:
      "Keeping vision-language assistants responsive under intermittent or low-bandwidth connections.",
    publishedAt: "2026-04-27",
    readTime: "6 min read",
    ...MOUNTAIN_IMAGE,
    sections: DEFAULT_SECTIONS,
  },
  {
    slug: "building-a-consented-speech-corpus",
    type: "Guides",
    category: "Speech and Voice",
    title: "Building a Consented Speech Corpus with Local Communities",
    summary:
      "Guidelines for informed consent, compensation, and transparent governance in speech data collection.",
    publishedAt: "2026-04-12",
    readTime: "7 min read",
    ...MOUNTAIN_IMAGE,
    sections: DEFAULT_SECTIONS,
  },
  {
    slug: "deepfusion-at-interspeech-2026",
    type: "Press",
    category: "Research",
    title: "DeepFusion Research Accepted at Interspeech 2026",
    summary:
      "Highlights from DeepFusion AI Labs research accepted at Interspeech 2026.",
    publishedAt: "2026-03-30",
    readTime: "2 min read",
    ...MOUNTAIN_IMAGE,
    sections: DEFAULT_SECTIONS,
  },
  {
    slug: "parameter-efficient-fine-tuning",
    type: "Updates",
    category: "Model Efficiency",
    title: "Parameter-Efficient Fine-Tuning Without the Accuracy Loss",
    summary:
      "Adapting pretrained models with fewer trainable parameters while preserving task accuracy.",
    publishedAt: "2026-03-14",
    readTime: "5 min read",
    ...MOUNTAIN_IMAGE,
    sections: DEFAULT_SECTIONS,
  },
];

export function getBlogBySlug(slug: string) {
  return blogs.find((blog) => blog.slug === slug);
}
