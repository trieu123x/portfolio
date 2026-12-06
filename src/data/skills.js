/**
 * SKILLS DATA
 * Thêm / sửa / xoá nhóm kỹ năng tại đây.
 * Mỗi object gồm:
 *   id    – unique key (tên nhóm dịch nằm ở translations.js → skills.groups[id])
 *   title – tên nhóm mặc định
 *   items – mảng tên skill (hiển thị dạng tag)
 */
const skills = [
  {
    id: 'genai',
    title: 'GenAI & Agents',
    items: [
      'LLMs (Claude, Gemini, GPT)',
      'AI Agents (LangGraph)',
      'Hybrid RAG & Reranking',
      'Prompt Engineering',
      'Vector Search (pgvector)',
      'Recall@K / MRR / Faithfulness',
    ],
  },
  {
    id: 'vision-3d',
    title: 'Computer Vision & 3D',
    items: [
      'YOLOv8 / YOLO11',
      'ResNet / SigLIP2',
      'VLM',
      'OpenCV',
      '3D Gaussian Splatting',
      'FLAME / FlashAvatar',
      'Face Tracking',
      'mAP / F1 / PSNR',
    ],
  },
  {
    id: 'speech',
    title: 'Speech & Talking Avatar',
    items: [
      'TTS (VITS + XPhoneBERT)',
      'Vietnamese G2P',
      'Voice Fine-tuning',
      'Audio-to-Expression',
      'Real-time Streaming (WebSocket)',
    ],
  },
  {
    id: 'languages-frameworks',
    title: 'Languages & Frameworks',
    items: [
      'Python',
      'TypeScript / JavaScript',
      'SQL',
      'PyTorch',
      'HuggingFace',
      'FastAPI',
      'React / Next.js',
      'Node.js / Express',
    ],
  },
  {
    id: 'backend-infra',
    title: 'Backend & Infra',
    items: [
      'PostgreSQL / pgvector',
      'Redis / Celery',
      'Supabase / Prisma',
      'Docker',
      'GitHub Actions',
      'AWS',
      'Multi-tenant SaaS / RBAC',
    ],
  },
  {
    id: 'tools-gpu',
    title: 'Tools & GPU',
    items: [
      'NVIDIA CUDA',
      'Cloud GPU (A40)',
      'Kaggle',
      'Gradio',
      'Linux',
      'Git / GitHub',
    ],
  },
];

export default skills;
