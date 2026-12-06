/**
 * TRANSLATIONS – EN & VI
 * Thêm / sửa nội dung dịch tại đây.
 */

const translations = {
  en: {
    /* ── Nav ── */
    nav: {
      home:       '#home',
      experience: '#experience',
      projects:   '#projects',
      skills:   '#skills',
      about:    '#about-me',
      contact:  '#contacts',
    },

    /* ── Hero ── */
    hero: {
      roles: [
        'AI Engineer & ML Developer',
        'AI Agent Builder',
        '3D Gaussian Avatar Developer',
        'Vietnamese TTS Developer',
        'Computer Vision Developer',
      ],
      greeting: 'is a',
      desc1:    '// Passionate about Generative AI',
      desc2:    '// Building AI agents, 3D talking avatars & TTS',
      contactBtn: 'Contact me !!',
      githubBtn:  'my-git',
      status:     'Currently working on AI projects',
      workingOn:  'Currently working on\n  Matching SaaS',
    },

    /* ── Quote ── */
    quote: {
      text:   "I only deploy once, but I've been building for ten years.",
      author: '— Đinh Hải Triều',
    },

    /* ── Experience ── */
    experience: {
      title: 'experience',
      items: [
        {
          company:  'IKA-KENSAKI',
          role:     'AI & Software Engineer',
          team:     'AI Matching Project',
          period:   'Aug 2026 – Present',
          location: 'Saitama, Japan (Remote)',
          summary:  'IKA-KENSAKI is a Japanese IT company that helps businesses improve their operations with AI and IT, from generative AI adoption and data platforms to cloud products and DX consulting.',
          bullets: [
            'AI Matching: a B2B SaaS platform that connects companies with research from Japanese universities, helping them find the right researchers and technologies for their needs',
            'A company describes its need and gets a Top 10 of relevant research papers with the evidence behind each match, plus an AI chat that answers questions and cites its sources',
          ],
          tech: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'RAG', 'AWS'],
        },
        {
          company:  'Yopaz',
          role:     'AI Engineer Intern',
          team:     'R&D Team',
          period:   'Jul 2026 – Oct 2026',
          location: 'Hanoi, Vietnam',
          summary:  'Yopaz is a software company in Hanoi with a branch in Tokyo, building software for Japanese clients. In the R&D team, I built AI solutions with vision-language models and LLM agents.',
          bullets: [
            'CAD Drawing Analysis: used a VLM to read annotations from 2D engineering drawings and link them to 3D models',
            'Marketing Agent: built an LLM agent that generates social media posts, with RAG and human approval',
          ],
          tech: ['Python', 'VLM', 'LLM Agent', 'LangGraph', 'RAG', 'FastAPI'],
        },
      ],
    },

    /* ── Projects ── */
    projects: {
      title:     'projects',
      viewAll:   'View all',
      live:      'Live',
      code:      'Cached',
      comingSoon: 'Coming soon',
      items: [
        {
          title: 'AI Workforce – Enterprise Multi-Agent Platform',
          desc:  'Multi-tenant enterprise platform where AI agents (HR, Legal, Finance, Marketing, Knowledge, CEO Assistant) work alongside employees. Each agent runs on its own LangGraph graph with tool permissions, human-in-the-loop approvals, hybrid RAG over company documents, audit logging and AI cost tracking.',
        },
        {
          title: 'Fall Detection – Two-Stage Vision Pipeline',
          desc:  'Video fall detection system. YOLO11s + ByteTrack detects and tracks each person, then an ensemble of SigLIP2 zero-shot and a YOLO11x fall model classifies posture per track, smoothed by majority voting. F1 0.897, recall 0.982 on 900 labeled person crops.',
        },
        {
          title: 'K-Hospital – MediCare',
          desc:  'Full-stack hospital appointment platform with an end-to-end RAG pipeline: query rewriting, hybrid vector search (pgvector + keyword), and real-time LLM streaming with Gemini fallback handling.',
        },
        {
          title: 'Garbage Classification System',
          desc:  'Real-time 12-class garbage detection & classification. Two-stage pipeline: YOLOv8 for detection + ResNet50 for classification. Achieved mAP@50: 0.86, accuracy: 0.93.',
        },
        {
          title: 'License Plate Recognition System',
          desc:  'Two-stage AI pipeline for vehicle license plate detection and optical character recognition (OCR). Uses YOLOv8 for plate localization and a fine-tuned ResNet-50 classifier for character recognition. Includes deskewing logic and Vietnamese license plate syntax rules.',
        },
        {
          title: 'AI Pattern Detection',
          desc:  'Zero-shot technical symbol detector for engineering drawings. Uses multi-scale × multi-angle template matching (TM_CCOEFF_NORMED) + two-level NMS. No training data required — just 1 template image. Includes Gradio UI with spotlight visualization.',
        },
        {
          title: 'Exclusive – E-Commerce Platform',
          desc:  'Full-stack e-commerce with dynamic sales pricing, inventory locking, COD/VNPay/Stripe payments, admin revenue analytics (monthly/weekly/daily stacked charts), wishlist, reviews, and VIP program.',
        },
        {
          title: 'Premium Weather Dashboard',
          desc:  'Sophisticated weather app with realistic Framer Motion animations (snow, rain, storms, sun rays), glassmorphism UI, hierarchical country→city search, pinned favorites, and full EN/VI i18n support.',
        },
        {
          title: 'Next Project',
          desc:  'Always building something new. Stay tuned for the next AI-powered project coming soon.',
        },
      ],
    },

    /* ── Skills ── */
    skills: {
      title: 'skills',
      groups: {
        'genai':                'GenAI & Agents',
        'vision-3d':            'Computer Vision & 3D',
        'speech':               'Speech & Talking Avatar',
        'languages-frameworks': 'Languages & Frameworks',
        'backend-infra':        'Backend & Infra',
        'tools-gpu':            'Tools & GPU',
      },
    },

    /* ── About ── */
    about: {
      title:    'about-me',
      funFacts: 'my-fun-facts',
      readMore: 'Read more',
      para1:    "Hello! I'm",
      para1b:   ', an IT student at',
      para1c:   'Posts and Telecommunications Institute of Technology (PTIT)',
      para1d:   ', Hanoi.',
      para2a:   "I'm passionate about",
      para2b:   'and',
      para2c:   '. I build AI agents and AI products end to end, and work on 3D talking avatars (Gaussian Splatting on FLAME) and Vietnamese text-to-speech.',
      para3:    'Currently working as an',
      para3b:   'at IKA-KENSAKI, building a SaaS platform that matches companies with research from Japanese universities. Before that, I built VLM and LLM agent solutions in the R&D team at Yopaz.',
      aiEngineer: 'AI & Software Engineer',
      genAI:    'Generative AI',
      cv:       'Computer Vision',
      facts: [
        'I debug problems before writing solutions',
        'I optimize before I scale',
        'I prefer architecture over quick hacks',
        'I build systems, not scripts',
        'I ship only when it\'s solid',
      ],
    },

    /* ── Contact ── */
    contact: {
      title:     'contacts',
      cardTitle: 'Message me here',
      intro1:    "I'm open to freelance projects and collaborations on AI agents, 3D talking avatars and Vietnamese TTS.",
      intro2:    "If you have an idea, a question, or just want to talk about AI, don't hesitate to contact me!",
    },

    /* ── Footer ── */
    footer: {
      media:     'Media',
      copyright: '© 2025 Made by',
    },
  },

  /* ════════════════════════════════════════════ */
  vi: {
    /* ── Nav ── */
    nav: {
      home:       '#trang chủ',
      experience: '#kinh nghiệm',
      projects:   '#dự án',
      skills:   '#kỹ năng',
      about:    '#về tôi',
      contact:  '#liên hệ',
    },

    /* ── Hero ── */
    hero: {
      roles: [
        'Kỹ sư AI & Lập trình viên ML',
        'Xây dựng AI Agent',
        'Lập trình viên Avatar 3D Gaussian',
        'Lập trình viên TTS tiếng Việt',
        'Lập trình viên Computer Vision',
      ],
      greeting: 'là một',
      desc1:    '// Đam mê với Generative AI',
      desc2:    '// Xây dựng AI agent, avatar 3D biết nói & TTS',
      contactBtn: 'Liên hệ ngay !!',
      githubBtn:  'GitHub của tôi',
      status:     'Đang làm việc trên các dự án AI',
      workingOn:  'Đang phát triển\n  Matching SaaS',
    },


    /* ── Quote ── */
    quote: {
      text:   'Một lần triển khai — mười năm chuẩn bị.',
      author: '— Đinh Hải Triều',
    },

    /* ── Experience ── */
    experience: {
      title: 'kinh-nghiệm',
      items: [
        {
          company:  'IKA-KENSAKI',
          role:     'AI & Software Engineer',
          team:     'Dự án AI Matching',
          period:   '08/2026 – Hiện tại',
          location: 'Saitama, Nhật Bản (Remote)',
          summary:  'IKA-KENSAKI là công ty IT Nhật Bản, hỗ trợ doanh nghiệp cải tiến quy trình bằng AI và IT: triển khai Generative AI, xây dựng nền tảng dữ liệu, phát triển sản phẩm cloud và tư vấn chuyển đổi số.',
          bullets: [
            'AI Matching: nền tảng SaaS B2B kết nối doanh nghiệp với các nghiên cứu của trường đại học Nhật Bản, giúp doanh nghiệp tìm đúng nhà nghiên cứu và công nghệ phù hợp với nhu cầu',
            'Doanh nghiệp mô tả nhu cầu và nhận về Top 10 nghiên cứu liên quan kèm bằng chứng cho từng kết quả, cùng trợ lý AI hỏi đáp có trích dẫn nguồn',
          ],
          tech: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'RAG', 'AWS'],
        },
        {
          company:  'Yopaz',
          role:     'Thực tập sinh AI Engineer',
          team:     'Team R&D',
          period:   '07/2026 – 10/2026',
          location: 'Hà Nội, Việt Nam',
          summary:  'Yopaz là công ty phần mềm tại Hà Nội, có chi nhánh ở Tokyo, phát triển phần mềm cho khách hàng Nhật Bản. Trong team R&D, tôi xây dựng các giải pháp AI với mô hình thị giác–ngôn ngữ (VLM) và LLM agent.',
          bullets: [
            'Phân tích bản vẽ CAD: dùng VLM đọc chú thích trên bản vẽ kỹ thuật 2D và liên kết với mô hình 3D',
            'Marketing Agent: xây dựng LLM agent tạo bài đăng mạng xã hội, có RAG và bước người duyệt',
          ],
          tech: ['Python', 'VLM', 'LLM Agent', 'LangGraph', 'RAG', 'FastAPI'],
        },
      ],
    },

    /* ── Projects ── */
    projects: {
      title:      'dự-án',
      viewAll:    'Xem tất cả',
      live:       'Demo',
      code:       'Mã nguồn',
      comingSoon: 'Sắp ra mắt',
      items: [
        {
          title: 'AI Workforce – Nền tảng Đa tác tử cho Doanh nghiệp',
          desc:  'Nền tảng doanh nghiệp đa tenant, nơi các AI agent (Nhân sự, Pháp chế, Tài chính, Marketing, Tri thức, Trợ lý CEO) làm việc cùng nhân viên. Mỗi agent chạy trên một graph LangGraph riêng, có phân quyền tool, phê duyệt human-in-the-loop, hybrid RAG trên tài liệu công ty, audit log và theo dõi chi phí AI.',
        },
        {
          title: 'Phát hiện Té ngã – Pipeline Thị giác 2 tầng',
          desc:  'Hệ thống phát hiện té ngã từ video. YOLO11s + ByteTrack phát hiện và theo dõi từng người, sau đó tổ hợp SigLIP2 zero-shot và model té ngã YOLO11x phân loại tư thế trên từng track, làm mượt bằng bỏ phiếu đa số. F1 0.897, recall 0.982 trên 900 ảnh crop người có nhãn.',
        },
        {
          title: 'K-Hospital – MediCare',
          desc:  'Nền tảng đặt lịch khám bệnh full-stack với pipeline RAG: viết lại truy vấn, tìm kiếm vector lai (pgvector + từ khóa), và streaming LLM thời gian thực với xử lý fallback Gemini.',
        },
        {
          title: 'Phân loại rác thải',
          desc:  'Phát hiện & phân loại rác thải thời gian thực 12 lớp. Pipeline 2 tầng: YOLOv8 để phát hiện + ResNet50 để phân loại. Đạt mAP@50: 0.86, độ chính xác: 0.93.',
        },
        {
          title: 'Nhận diện Biển số xe',
          desc:  'Hệ thống AI hai giai đoạn để phát hiện biển số xe và nhận diện ký tự quang học (OCR). Sử dụng YOLOv8 để định vị biển số và bộ phân loại ResNet-50 được fine-tune để nhận diện ký tự. Tích hợp thuật toán xoay thẳng biển số và áp dụng luật cấu trúc biển số Việt Nam.',
        },
        {
          title: 'Phát hiện mẫu AI',
          desc:  'Bộ phát hiện ký hiệu kỹ thuật zero-shot cho bản vẽ kỹ thuật. Sử dụng template matching đa tỉ lệ × đa góc (TM_CCOEFF_NORMED) + NMS 2 tầng. Không cần dữ liệu huấn luyện — chỉ cần 1 ảnh mẫu. Giao diện Gradio với spotlight visualization.',
        },
        {
          title: 'Exclusive – Nền tảng Thương mại Điện tử',
          desc:  'E-commerce full-stack với định giá khuyến mãi động, khóa hàng tồn, thanh toán COD/VNPay/Stripe, dashboard phân tích doanh thu admin (biểu đồ tháng/tuần/ngày), danh sách yêu thích, đánh giá sản phẩm, và chương trình VIP.',
        },
        {
          title: 'Weather Dashboard cao cấp',
          desc:  'Ứng dụng thời tiết phù hợp với animation Framer Motion chân thực (tuyết, mưa, bão, nắng), giao diện glassmorphism, tìm kiếm phân cấp quốc gia→thành phố, địa điểm yêu thích, và hỗ trợ đa ngôn ngữ EN/VI.',
        },
        {
          title: 'Dự án tiếp theo',
          desc:  'Luôn luôn xây dựng điều gì đó mới. Hãy đón chờ dự án AI tiếp theo sắp ra mắt.',
        },
      ],
    },

    /* ── Skills ── */
    skills: {
      title: 'kỹ-năng',
      groups: {
        'genai':                'GenAI & Agent',
        'vision-3d':            'Thị giác máy tính & 3D',
        'speech':               'Giọng nói & Avatar biết nói',
        'languages-frameworks': 'Ngôn ngữ & Framework',
        'backend-infra':        'Backend & Hạ tầng',
        'tools-gpu':            'Công cụ & GPU',
      },
    },

    /* ── About ── */
    about: {
      title:    'về-tôi',
      funFacts: 'sự-thật-thú-vị',
      readMore: 'Đọc thêm',
      para1:    'Xin chào! Tôi là',
      para1b:   ', sinh viên năm 3 ngành CNTT tại',
      para1c:   'Học viện Công nghệ Bưu chính Viễn thông (PTIT)',
      para1d:   ', Hà Nội.',
      para2a:   'Tôi đam mê với',
      para2b:   'và',
      para2c:   '. Tôi xây dựng AI agent và sản phẩm AI từ đầu đến cuối, đồng thời làm avatar 3D biết nói (Gaussian Splatting trên lưới FLAME) và chuyển văn bản thành giọng nói (TTS) tiếng Việt.',
      para3:    'Hiện đang làm',
      para3b:   'tại IKA-KENSAKI, phát triển nền tảng SaaS ghép nối doanh nghiệp với nghiên cứu của các trường đại học Nhật Bản. Trước đó, tôi xây dựng giải pháp VLM và LLM agent trong team R&D tại Yopaz.',
      aiEngineer: 'AI & Software Engineer',
      genAI:    'Generative AI',
      cv:       'Computer Vision',
      facts: [
        'Tôi debug vấn đề trước khi viết giải pháp',
        'Tôi tối ưu trước khi mở rộng quy mô',
        'Tôi ưu tiên kiến trúc hơn giải pháp tạm bợ',
        'Tôi xây dựng hệ thống, không chỉ script',
        'Tôi chỉ ship khi mọi thứ đã thực sự chắc chắn',
      ],
    },

    /* ── Contact ── */
    contact: {
      title:     'liên-hệ',
      cardTitle: 'Nhắn tin cho tôi',
      intro1:    'Tôi sẵn sàng nhận dự án freelance và hợp tác về AI agent, avatar 3D biết nói và TTS tiếng Việt.',
      intro2:    'Nếu bạn có ý tưởng, câu hỏi hay chỉ muốn trao đổi về AI, đừng ngại liên hệ với tôi!',
    },

    /* ── Footer ── */
    footer: {
      media:     'Mạng xã hội',
      copyright: '© 2025 Tạo bởi',
    },
  },
};

export default translations;
