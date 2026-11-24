import type { Citation } from "@/utils/bibtex";

export type Publication = {
  slug: string;
  /** ISO month, e.g. "2026-08". */
  date: string;
  category: string;
  title: string;
  accent: string;
  citation: Citation;
};

export const publications: Publication[] = [
  {
    slug: "streaming-nepali-speech-recognition",
    date: "2026-08",
    category: "Speech and Voice",
    title: "Streaming Nepali Speech Recognition with Cache-Aware Conformers",
    accent: "linear-gradient(135deg, #2b2f38 0%, #4a5568 60%, #1a1d23 100%)",
    citation: {
      key: "deepfusion_streaming_nepali_asr",
      authors: "[Author names]",
      venue: "[Venue or arXiv ID]",
    },
  },
  {
    slug: "cross-lingual-transfer-himalayan-dialects",
    date: "2026-07",
    category: "Speech and Voice",
    title: "Cross-Lingual Transfer for Low-Resource Himalayan Dialects",
    accent: "linear-gradient(135deg, #1f2937 0%, #374151 60%, #111827 100%)",
    citation: {
      key: "deepfusion_cross_lingual_transfer_himalayan_dialects",
      authors: "[Author names]",
      venue: "[Venue or arXiv ID]",
    },
  },
  {
    slug: "on-device-wake-word-detection",
    date: "2026-06",
    category: "Edge AI",
    title: "On-Device Wake-Word Detection Under 50KB with half a second time",
    accent: "linear-gradient(135deg, #232733 0%, #3a4150 60%, #14161c 100%)",
    citation: {
      key: "deepfusion_on_device_wake_word_detection",
      authors: "[Author names]",
      venue: "[Venue or arXiv ID]",
    },
  },
  {
    slug: "multimodal-grounding-for-low-bandwidth",
    date: "2026-05",
    category: "Multimodal",
    title: "Multimodal Grounding for Low-Bandwidth Environments",
    accent: "linear-gradient(135deg, #262a35 0%, #454b5c 60%, #16181e 100%)",
    citation: {
      key: "deepfusion_multimodal_grounding_for_low_bandwidth",
      authors: "[Author names]",
      venue: "[Venue or arXiv ID]",
    },
  },
  {
    slug: "synthetic-data-for-endangered-languages",
    date: "2026-04",
    category: "Data and Ethics",
    title: "Synthetic Data Generation for Endangered Language Preservation",
    accent: "linear-gradient(135deg, #2a2e39 0%, #4b5163 60%, #17191f 100%)",
    citation: {
      key: "deepfusion_synthetic_data_for_endangered_languages",
      authors: "[Author names]",
      venue: "[Venue or arXiv ID]",
    },
  },
  {
    slug: "efficient-fine-tuning-conformer-backbones",
    date: "2026-03",
    category: "Model Efficiency",
    title: "Efficient Fine-Tuning of Conformer Backbones with LoRA",
    accent: "linear-gradient(135deg, #21242e 0%, #3d4354 60%, #121319 100%)",
    citation: {
      key: "deepfusion_efficient_fine_tuning_conformer_backbones",
      authors: "[Author names]",
      venue: "[Venue or arXiv ID]",
    },
  },
  {
    slug: "noise-robust-transcription-field-recordings",
    date: "2026-02",
    category: "Speech and Voice",
    title: "Noise-Robust Transcription for Field Recordings",
    accent: "linear-gradient(135deg, #272b36 0%, #474d5f 60%, #15171d 100%)",
    citation: {
      key: "deepfusion_noise_robust_transcription_field_recordings",
      authors: "[Author names]",
      venue: "[Venue or arXiv ID]",
    },
  },
  {
    slug: "speaker-diarization-code-switched-speech",
    date: "2026-01",
    category: "Speech and Voice",
    title: "Speaker Diarization for Code-Switched Speech",
    accent: "linear-gradient(135deg, #232630 0%, #3f465a 60%, #131419 100%)",
    citation: {
      key: "deepfusion_speaker_diarization_code_switched_speech",
      authors: "[Author names]",
      venue: "[Venue or arXiv ID]",
    },
  },
  {
    slug: "privacy-preserving-voice-datasets",
    date: "2025-12",
    category: "Data and Ethics",
    title: "Privacy-Preserving Collection of Voice Datasets",
    accent: "linear-gradient(135deg, #262a33 0%, #454b5b 60%, #16181d 100%)",
    citation: {
      key: "deepfusion_privacy_preserving_voice_datasets",
      authors: "[Author names]",
      venue: "[Venue or arXiv ID]",
    },
  },
  {
    slug: "benchmarking-asr-south-asian-languages",
    date: "2025-11",
    category: "Evaluation",
    title: "Benchmarking ASR Across Twelve South Asian Languages",
    accent: "linear-gradient(135deg, #20232c 0%, #3b4150 60%, #101216 100%)",
    citation: {
      key: "deepfusion_benchmarking_asr_south_asian_languages",
      authors: "[Author names]",
      venue: "[Venue or arXiv ID]",
    },
  },
];