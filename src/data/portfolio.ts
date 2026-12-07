export type Locale = "vi" | "en";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  context: string;
  period: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  summary: string;
  highlights: string[];
  architectureNote: string;
  morphLabel: string;
}

export interface SkillGroup {
  id: string;
  accentIndex: 1 | 2 | 3 | 4;
  title: string;
  description: string;
  items: string[];
}

export interface CompetitionItem {
  name: string;
  year: string;
  focus: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface ConciergeChip {
  id: string;
  label: string;
  query: string;
}

export interface ConciergeAnswer {
  id: string;
  badge: string;
  title: string;
  summary: string;
  bullets: string[];
  actionLabel?: string;
  actionType?: "open-project" | "scroll";
  actionTarget?: string;
}

export interface PortfolioDictionary {
  nav: {
    domain: string;
    projects: string;
    skills: string;
    credentials: string;
    contact: string;
    downloadCv: string;
    soundOn: string;
    soundOff: string;
  };
  holdIndicator: {
    idle: string;
    active: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2Italic: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    credentialStrip: string;
  };
  concierge: {
    eyebrow: string;
    title: string;
    subtitle: string;
    statusReady: string;
    statusPulsing: string;
    placeholder: string;
    submitLabel: string;
    chips: ConciergeChip[];
    defaultAnswer: ConciergeAnswer;
  };
  projectsSection: {
    eyebrow: string;
    titleLine1: string;
    titleLine2Italic: string;
    subtitle: string;
    inspectLabel: string;
    liveLabel: string;
    githubLabel: string;
    modalArchitectureTitle: string;
    modalCapabilitiesTitle: string;
    modalCloseLabel: string;
  };
  projects: ProjectItem[];
  skillsSection: {
    eyebrow: string;
    titleLine1: string;
    titleLine2Italic: string;
    subtitle: string;
    groups: SkillGroup[];
  };
  credentialsSection: {
    eyebrow: string;
    titleLine1: string;
    titleLine2Italic: string;
    subtitle: string;
    educationTitle: string;
    education: {
      university: string;
      faculty: string;
      major: string;
      period: string;
      gpaLabel: string;
      gpaValue: string;
      highlightLabel: string;
      highlightValue: string;
      foundationsLabel: string;
      foundations: string[];
    };
    competitionsTitle: string;
    competitions: CompetitionItem[];
    certificationsTitle: string;
    certifications: CertificationItem[];
  };
  contactFinale: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2Italic: string;
    subtitle: string;
    cvLabel: string;
    cvHref: string;
    copyLabel: string;
    copiedLabel: string;
    emailLabel: string;
    email: string;
    phoneLabel: string;
    phone: string;
    githubLabel: string;
    githubUrl: string;
    githubHandle: string;
    locationLabel: string;
    location: string;
    footerLine: string;
  };
}

export const PORTFOLIO_DATA: Record<Locale, PortfolioDictionary> = {
  vi: {
    nav: {
      domain: "portfolio.duydev.cloud",
      projects: "Dự án",
      skills: "Kỹ năng",
      credentials: "Học vấn",
      contact: "Liên hệ",
      downloadCv: "Tải CV (PDF)",
      soundOn: "Tắt âm thanh",
      soundOff: "Bật âm thanh",
    },
    holdIndicator: {
      idle: "NHẤN GIỮ BẤT KỲ ĐÂU ĐỂ CỘNG HƯỞNG",
      active: "ĐANG CỘNG HƯỞNG NĂNG LƯỢNG...",
    },
    hero: {
      eyebrow: "AI SYSTEMS & AGENT ENGINEER • UIT GPA 8.35/10",
      headlineLine1: "Xây dựng AI thực chiến.",
      headlineLine2Italic: "Tinh gọn & có chiều sâu.",
      intro:
        "Mình là Đặng Hoàng Anh Duy — sinh viên năm hai ngành Công nghệ Thông tin tại UIT – ĐHQG-TP.HCM. Mình phát triển sản phẩm web AI thực tiễn, AI chạy cục bộ ưu tiên quyền riêng tư (ONNX), xác thực AI Vision và hệ thống điều phối Multi-Agent hướng tới các đội ngũ AI Healthcare & Applied AI.",
      primaryCta: "Khám phá dự án",
      secondaryCta: "Hỏi Trợ lý AI",
      credentialStrip:
        "MoMo Tech Contest 2026 • AI Riser Vietnam • Google Gemini Certified",
    },
    concierge: {
      eyebrow: "AI PORTFOLIO CONCIERGE",
      title: "Ask Duy's AI Concierge",
      subtitle:
        "Chọn gợi ý hoặc nhập từ khóa — khối cầu WebGL phía sau sẽ cộng hưởng và trả về tóm tắt kỹ thuật đã kiểm chứng.",
      statusReady: "Sẵn sàng",
      statusPulsing: "Đang cộng hưởng...",
      placeholder: "Nhập từ khóa: ONNX, AI Vision, Docker, GPA...",
      submitLabel: "Truy vấn hồ sơ",
      chips: [
        {
          id: "projects",
          label: "Tóm tắt 3 dự án AI",
          query: "Tóm tắt 3 dự án AI",
        },
        {
          id: "agent-onnx",
          label: "Kinh nghiệm AI Agent & ONNX",
          query: "Kinh nghiệm AI Agent & ONNX",
        },
        {
          id: "credentials",
          label: "Học vấn & Chứng chỉ",
          query: "Học vấn & Chứng chỉ",
        },
        {
          id: "contact",
          label: "Thông tin liên hệ",
          query: "Thông tin liên hệ",
        },
      ],
      defaultAnswer: {
        id: "overview",
        badge: "TỔNG QUAN HỒ SƠ",
        title: "AI Systems, Privacy ONNX & Applied Multi-Agent",
        summary:
          "Từ xác thực biên lai chuyển khoản bằng AI Vision đến mô hình ONNX chạy cục bộ trên trình duyệt, mọi sản phẩm đều ưu tiên độ tin cậy và bảo mật dữ liệu.",
        bullets: [
          "Merchant AI Copilot: Trích xuất & đối soát biên lai AI Vision, tạo đơn đa phương thức.",
          "DuyDev Studio: 65+ công cụ xử lý tệp tin tự host trên Ubuntu Server + Docker + Tailscale VPN.",
          "DanDan: Mô hình ONNX trình duyệt lọc lừa đảo & ẩn danh PII trước khi gọi Gemini API.",
        ],
        actionLabel: "Đi tới 3 dự án",
        actionType: "scroll",
        actionTarget: "projects",
      },
    },
    projectsSection: {
      eyebrow: "FLAGSHIP SCROLLYTELLING • 01 — 03",
      titleLine1: "Ba sản phẩm AI & hệ thống",
      titleLine2Italic: "đã triển khai thực tế.",
      subtitle:
        "Cuộn qua từng chương để quan sát khối cầu 3D chuyển trạng thái theo kiến trúc của từng sản phẩm.",
      inspectLabel: "Chi tiết kiến trúc",
      liveLabel: "Trải nghiệm Live",
      githubLabel: "GitHub",
      modalArchitectureTitle: "Kiến trúc & Điểm nhấn kỹ thuật",
      modalCapabilitiesTitle: "Tính năng cốt lõi đã kiểm chứng",
      modalCloseLabel: "Đóng cửa sổ chi tiết",
    },
    projects: [
      {
        id: "merchant-ai-copilot",
        index: "01",
        title: "Merchant AI Copilot – Trợ lý bán hàng",
        subtitle: "AI Vision Verification & Multimodal Commerce",
        context: "MoMo Tech Contest 2026",
        period: "11/2026",
        stack: ["Next.js", "TypeScript", "Supabase", "AI Vision"],
        liveUrl: "https://merchant-ai-copilot.vercel.app",
        githubUrl: "https://github.com/Duy-D3v",
        summary:
          "Trợ lý bán hàng cho phép tiểu thương xác thực biên lai chuyển khoản ngân hàng bằng AI Vision trước khi chốt đơn, kết hợp tạo đơn hàng đa phương thức từ văn bản tự nhiên, giọng nói và ảnh viết tay.",
        highlights: [
          "Trích xuất và đối soát tự động từ ảnh biên lai: số tiền, mã giao dịch, mốc thời gian và các chỉ dấu nghi ngờ chỉnh sửa/làm giả trước khi xác nhận.",
          "Tạo đơn hàng đa phương thức linh hoạt từ văn bản tự nhiên, giọng nói và ảnh ghi chú viết tay.",
          "Lưu trữ lịch sử đối soát và trạng thái đơn theo thời gian thực trên Supabase với TypeScript.",
        ],
        architectureNote:
          "Pipeline tách riêng bước trích xuất thị giác biên lai và lớp kiểm tra bất thường siêu dữ liệu, giúp giảm sai sót trong giờ cao điểm bán hàng.",
        morphLabel: "Vòng quét AI Vision hổ phách",
      },
      {
        id: "duydev-studio",
        index: "02",
        title: "DuyDev Studio – Bộ công cụ xử lý tài liệu & tệp tin",
        subtitle: "65+ Multi-Format Utilities • Self-Hosted Ubuntu",
        context: "Dự án cá nhân",
        period: "09/2026 – 12/2026",
        stack: [
          "Python",
          "Fastify",
          "Redis",
          "Docker",
          "Ubuntu Linux",
          "Tailscale VPN",
        ],
        liveUrl: "https://studio.duydev.cloud",
        githubUrl: "https://github.com/Duy-D3v",
        summary:
          "Bộ công cụ web hợp nhất hơn 65 quy trình chuyển đổi tệp đa định dạng, gộp/nén/mã hóa PDF, tạo và quét mã QR cùng các tiện ích media đa nền tảng; đóng gói container và tự vận hành trên máy chủ Ubuntu cá nhân.",
        highlights: [
          "Hơn 65 tác vụ chuyển đổi tệp đa định dạng cùng bộ công cụ gộp, nén và đặt mật khẩu mã hóa PDF.",
          "Tích hợp trình tạo & quét mã QR và các workflow xử lý media đa nền tảng điều phối qua hàng đợi Redis.",
          "Container hóa hoàn chỉnh bằng Docker trên Ubuntu Linux và truy cập an toàn qua mạng riêng Tailscale VPN.",
        ],
        architectureNote:
          "API Gateway Fastify phản hồi nhanh kết hợp worker Python bất đồng bộ qua Redis, tách ly môi trường xử lý tệp bằng Docker container.",
        morphLabel: "Cụm container Docker cấu trúc",
      },
      {
        id: "dandan-ai",
        index: "03",
        title: "DanDan – Trợ lý AI cá nhân",
        subtitle: "Browser-Local ONNX Privacy & Sync",
        context: "Nhóm 3 thành viên",
        period: "11/2026 – 12/2026",
        stack: [
          "Next.js",
          "ONNX Runtime Web",
          "Gemini API",
          "Supabase",
          "Google OAuth",
        ],
        liveUrl: "https://dandanait.vercel.app",
        githubUrl: "https://github.com/Duy-D3v",
        summary:
          "Trợ lý AI cá nhân chạy mô hình ONNX cục bộ trực tiếp trên trình duyệt để cảnh báo tin nhắn lừa đảo và ẩn danh thông tin định danh (PII) trước khi gọi API đám mây, kèm OCR hóa đơn chi tiêu và đồng bộ hai chiều Google Calendar & Gmail.",
        highlights: [
          "Suy luận ONNX Runtime Web ngay trên trình duyệt để phát hiện tin nhắn lừa đảo và ẩn danh PII trước khi dữ liệu chạm tới Gemini API.",
          "Ghi nhận chi tiêu tự động qua OCR hóa đơn và lưu trữ có cấu trúc trên Supabase.",
          "Đăng nhập Google OAuth và đồng bộ hai chiều lịch trình Google Calendar cùng hộp thư Gmail.",
        ],
        architectureNote:
          "Lớp lọc dữ liệu nhạy cảm chạy ngay tại biên (client-side ONNX) — mô hình kiến trúc trực tiếp giải quyết bài toán quyền riêng tư cho AI Healthcare & Personal AI.",
        morphLabel: "Lớp lá chắn bảo mật ONNX cục bộ",
      },
    ],
    skillsSection: {
      eyebrow: "ENGINEERING CONSTELLATION",
      titleLine1: "Năng lực kỹ thuật",
      titleLine2Italic: "& hệ sinh thái vận hành.",
      subtitle:
        "Di chuột qua từng trụ cột để cảm nhận sắc độ ánh sáng 3D biến đổi tương ứng với từng miền công nghệ.",
      groups: [
        {
          id: "agent-engineering",
          accentIndex: 1,
          title: "AI Agent Engineering",
          description:
            "Thiết kế ngữ cảnh, chuẩn hóa công cụ và điều phối nhiều agent hoàn thành chuỗi tác vụ phức tạp.",
          items: [
            "Prompt & Context Engineering",
            "MCP",
            "Viết Agent Skills Rules",
            "Điều phối Multi-Agent",
            "Antigravity",
            "Codex",
          ],
        },
        {
          id: "core-languages",
          accentIndex: 2,
          title: "Ngôn ngữ nền tảng",
          description:
            "Nền tảng lập trình hướng đối tượng, cấu trúc dữ liệu, truy vấn cơ sở dữ liệu và web.",
          items: ["Python", "C++", "HTML", "SQL", "JavaScript cơ bản"],
        },
        {
          id: "deployment-infra",
          accentIndex: 3,
          title: "Triển khai & Hạ tầng",
          description:
            "Đưa sản phẩm từ môi trường phát triển lên cloud Vercel và máy chủ Ubuntu tự quản lý.",
          items: [
            "Next.js",
            "Supabase",
            "Docker",
            "Ubuntu Linux",
            "Tailscale VPN",
            "Vercel",
          ],
        },
        {
          id: "tools-language",
          accentIndex: 4,
          title: "Công cụ & Ngoại ngữ",
          description:
            "Quy trình kiểm soát phiên bản, thiết kế giao diện, kiểm thử API và đọc hiểu tài liệu kỹ thuật.",
          items: [
            "Git / GitHub",
            "VS Code",
            "Figma",
            "Postman",
            "Excel",
            "Tiếng Anh (đọc hiểu tài liệu kỹ thuật)",
          ],
        },
      ],
    },
    credentialsSection: {
      eyebrow: "ACADEMIC & VERIFIED CREDENTIALS",
      titleLine1: "Nền tảng học thuật,",
      titleLine2Italic: "cuộc thi & chứng chỉ.",
      subtitle:
        "Tích lũy tư duy hệ thống tại UIT song song với trải nghiệm thi đấu công nghệ và tự học chứng chỉ thực tế.",
      educationTitle: "Học vấn",
      education: {
        university:
          "Trường Đại học Công nghệ Thông tin – ĐHQG-TP.HCM (UIT)",
        faculty: "Khoa Khoa học và Kỹ thuật Thông tin",
        major: "Ngành Công nghệ Thông tin",
        period: "2025 – Hiện tại",
        gpaLabel: "GPA tích lũy",
        gpaValue: "8.35/10.0",
        highlightLabel: "Tiêu biểu",
        highlightValue: "Lập trình hướng đối tượng (9.5/10)",
        foundationsLabel: "Kiến thức nền tảng",
        foundations: [
          "Cấu trúc dữ liệu & Giải thuật",
          "OOP",
          "Cơ sở dữ liệu",
          "Mạng máy tính",
          "Tổ chức & Cấu trúc máy tính",
        ],
      },
      competitionsTitle: "Hoạt động & Cuộc thi",
      competitions: [
        {
          name: "MoMo Tech Contest 2026",
          year: "2026",
          focus: "AI Vision & Fintech Merchant Copilot",
        },
        {
          name: "Replit 10 Year Buildathon 2025",
          year: "2025",
          focus: "Rapid AI Product Prototyping",
        },
        {
          name: "AI Riser Vietnam 2026",
          year: "2026",
          focus: "Applied AI Systems",
        },
        {
          name: "CodeTour 2026",
          year: "2026",
          focus: "Competitive Problem Solving",
        },
        {
          name: "DevFest Google Cloud 2026",
          year: "2026",
          focus: "Cloud & Gemini Ecosystem",
        },
      ],
      certificationsTitle: "Chứng chỉ",
      certifications: [
        {
          title: "Generative AI & Responsible AI",
          issuer: "Coursera",
          date: "2025–2026",
        },
        {
          title: "Gemini Certified Student",
          issuer: "Google for Education",
          date: "12/2025",
        },
        {
          title: "Thành Thạo Docker",
          issuer: "Udemy",
          date: "11/2026",
        },
        {
          title: "Làm Chủ Git & GitHub",
          issuer: "Udemy",
          date: "10/2025",
        },
      ],
    },
    contactFinale: {
      eyebrow: "CONTACT & RESUME",
      headlineLine1: "Sẵn sàng đồng hành",
      headlineLine2Italic: "cùng đội ngũ AI.",
      subtitle:
        "Tìm kiếm cơ hội Thực tập sinh / Junior ở mảng AI Systems, Applied AI và AI Healthcare — nơi chất lượng kỹ thuật và quyền riêng tư dữ liệu được đặt lên hàng đầu.",
      cvLabel: "Tải CV (PDF)",
      cvHref: "/DangHoangAnhDuy_CV.pdf",
      copyLabel: "Sao chép",
      copiedLabel: "Đã chép",
      emailLabel: "Email",
      email: "duydang.work.dev@gmail.com",
      phoneLabel: "Điện thoại",
      phone: "0356 999 730",
      githubLabel: "GitHub",
      githubUrl: "https://github.com/Duy-D3v",
      githubHandle: "github.com/Duy-D3v",
      locationLabel: "Khu vực",
      location: "Quận 12, TP.HCM",
      footerLine: "Đặng Hoàng Anh Duy • portfolio.duydev.cloud",
    },
  },
  en: {
    nav: {
      domain: "portfolio.duydev.cloud",
      projects: "Projects",
      skills: "Skills",
      credentials: "Credentials",
      contact: "Contact",
      downloadCv: "Download CV (PDF)",
      soundOn: "Mute sound",
      soundOff: "Enable sound",
    },
    holdIndicator: {
      idle: "HOLD ANYWHERE TO PULSE",
      active: "RESONATING CORE...",
    },
    hero: {
      eyebrow: "AI SYSTEMS & AGENT ENGINEER • UIT GPA 8.35/10",
      headlineLine1: "Applied AI systems.",
      headlineLine2Italic: "Built with depth.",
      intro:
        "I'm Đặng Hoàng Anh Duy — a second-year IT student at UIT – VNU-HCM building practical AI web products, privacy-first on-device AI (ONNX), AI Vision verification, and Multi-Agent workflows tailored for AI Healthcare & Applied AI teams.",
      primaryCta: "Explore Projects",
      secondaryCta: "Ask AI Concierge",
      credentialStrip:
        "MoMo Tech Contest 2026 • AI Riser Vietnam • Google Gemini Certified",
    },
    concierge: {
      eyebrow: "AI PORTFOLIO CONCIERGE",
      title: "Ask Duy's AI Concierge",
      subtitle:
        "Click a chip or enter a keyword — the live 3D WebGL core pulses and surfaces verified profile notes.",
      statusReady: "Ready",
      statusPulsing: "Resonating...",
      placeholder: "Type keyword: ONNX, AI Vision, Docker, GPA...",
      submitLabel: "Query portfolio",
      chips: [
        {
          id: "projects",
          label: "Summarize 3 AI projects",
          query: "Summarize 3 AI projects",
        },
        {
          id: "agent-onnx",
          label: "AI Agent & ONNX experience",
          query: "AI Agent & ONNX experience",
        },
        {
          id: "credentials",
          label: "Education & Certifications",
          query: "Education & Certifications",
        },
        {
          id: "contact",
          label: "Contact information",
          query: "Contact information",
        },
      ],
      defaultAnswer: {
        id: "overview",
        badge: "PROFILE SNAPSHOT",
        title: "AI Systems, Local ONNX & Applied Multi-Agent",
        summary:
          "From AI Vision bank-transfer verification to browser-local ONNX privacy filters, every build prioritizes correctness and user data safety.",
        bullets: [
          "Merchant AI Copilot: AI Vision receipt verification & multimodal order creation.",
          "DuyDev Studio: 65+ document & media workflows self-hosted on Ubuntu + Docker + Tailscale VPN.",
          "DanDan: In-browser ONNX models flagging scams and anonymizing PII before Gemini API calls.",
        ],
        actionLabel: "View 3 projects",
        actionType: "scroll",
        actionTarget: "projects",
      },
    },
    projectsSection: {
      eyebrow: "FLAGSHIP SCROLLYTELLING • 01 — 03",
      titleLine1: "Three shipped AI &",
      titleLine2Italic: "systems products.",
      subtitle:
        "Scroll through each chapter to watch the 3D WebGL sculpture morph alongside the product's architecture.",
      inspectLabel: "Architecture Details",
      liveLabel: "Live Demo",
      githubLabel: "GitHub",
      modalArchitectureTitle: "Architecture & Engineering Notes",
      modalCapabilitiesTitle: "Verified Core Capabilities",
      modalCloseLabel: "Close details modal",
    },
    projects: [
      {
        id: "merchant-ai-copilot",
        index: "01",
        title: "Merchant AI Copilot",
        subtitle: "AI Vision Verification & Multimodal Sales Assistant",
        context: "MoMo Tech Contest 2026",
        period: "11/2026",
        stack: ["Next.js", "TypeScript", "Supabase", "AI Vision"],
        liveUrl: "https://merchant-ai-copilot.vercel.app",
        githubUrl: "https://github.com/Duy-D3v",
        summary:
          "AI-powered merchant assistant performing AI Vision bank-transfer receipt extraction and cross-checking (amount, transaction ID, timestamp, tampering cues) before confirmation alongside multimodal order intake.",
        highlights: [
          "AI Vision bank-transfer receipt verification extracting amount, transaction ID, timestamp, and forgery/tampering indicators prior to order confirmation.",
          "Multimodal order creation from natural language text, voice input, and handwritten order photos.",
          "Real-time reconciliation persisted via Supabase with type-safe Next.js & TypeScript workflows.",
        ],
        architectureNote:
          "Decouples visual OCR extraction from receipt anomaly heuristics so merchants detect edited transfer proofs during peak hours.",
        morphLabel: "Amber AI Vision scanner rings",
      },
      {
        id: "duydev-studio",
        index: "02",
        title: "DuyDev Studio",
        subtitle: "65+ Multi-Format Document & Media Utilities",
        context: "Personal Project",
        period: "09/2026 – 12/2026",
        stack: [
          "Python",
          "Fastify",
          "Redis",
          "Docker",
          "Ubuntu Linux",
          "Tailscale VPN",
        ],
        liveUrl: "https://studio.duydev.cloud",
        githubUrl: "https://github.com/Duy-D3v",
        summary:
          "65+ multi-format file conversions, PDF merge/compress/encrypt, QR generator/scanner, and multi-platform media tools; containerized and self-hosted on a personal Ubuntu server via Docker & Tailscale VPN.",
        highlights: [
          "65+ multi-format file conversions plus PDF merge, compression, and password encryption.",
          "Built-in QR generator/scanner and multi-platform media utility pipelines backed by Redis queues.",
          "Containerized with Docker on Ubuntu Linux and securely exposed via Tailscale VPN.",
        ],
        architectureNote:
          "Fastify API gateway dispatching isolated Python processing workers over Redis queues inside Docker containers.",
        morphLabel: "Structured Docker container nodes",
      },
      {
        id: "dandan-ai",
        index: "03",
        title: "DanDan",
        subtitle: "Privacy-First Personal AI Assistant",
        context: "3-Member Team",
        period: "11/2026 – 12/2026",
        stack: [
          "Next.js",
          "ONNX Runtime Web",
          "Gemini API",
          "Supabase",
          "Google OAuth",
        ],
        liveUrl: "https://dandanait.vercel.app",
        githubUrl: "https://github.com/Duy-D3v",
        summary:
          "Local client-side ONNX models running directly in-browser to flag scam messages and anonymize PII before calling cloud APIs, paired with OCR expense logging and two-way Google Calendar & Gmail sync.",
        highlights: [
          "Runs ONNX Runtime Web models directly in the browser to flag scam messages and redact PII before calling Gemini API.",
          "Automated OCR expense receipt logging structured in Supabase.",
          "Google OAuth login with two-way Google Calendar & Gmail synchronization.",
        ],
        architectureNote:
          "Client-side PII redaction at the edge directly translates to privacy-sensitive AI Healthcare and personal assistant workflows.",
        morphLabel: "Sapphire local ONNX privacy shield",
      },
    ],
    skillsSection: {
      eyebrow: "ENGINEERING CONSTELLATION",
      titleLine1: "Technical capabilities",
      titleLine2Italic: "& deployment stack.",
      subtitle:
        "Hover or focus any pillar to shift the 3D scene's chromatic hue and boost orbital luminosity.",
      groups: [
        {
          id: "agent-engineering",
          accentIndex: 1,
          title: "AI Agent Engineering",
          description:
            "Context structuring, tool protocols, and multi-agent coordination across complex workflows.",
          items: [
            "Prompt & Context Engineering",
            "MCP",
            "Agent Skills Rules",
            "Multi-Agent Orchestration",
            "Antigravity",
            "Codex",
          ],
        },
        {
          id: "core-languages",
          accentIndex: 2,
          title: "Core Languages",
          description:
            "Object-oriented systems, data structures, relational databases, and web foundations.",
          items: ["Python", "C++", "HTML", "SQL", "JavaScript fundamentals"],
        },
        {
          id: "deployment-infra",
          accentIndex: 3,
          title: "Deployment & Infrastructure",
          description:
            "Shipping production apps across serverless Vercel builds and self-hosted Dockerized Ubuntu servers.",
          items: [
            "Next.js",
            "Supabase",
            "Docker",
            "Ubuntu Linux",
            "Tailscale VPN",
            "Vercel",
          ],
        },
        {
          id: "tools-language",
          accentIndex: 4,
          title: "Tools & Language",
          description:
            "Version control, UI prototyping, API testing, and technical English reading comprehension.",
          items: [
            "Git / GitHub",
            "VS Code",
            "Figma",
            "Postman",
            "Excel",
            "English (technical documentation reading)",
          ],
        },
      ],
    },
    credentialsSection: {
      eyebrow: "ACADEMIC & VERIFIED CREDENTIALS",
      titleLine1: "University rigor,",
      titleLine2Italic: "competitions & certifications.",
      subtitle:
        "Computer science fundamentals at UIT – VNU-HCM reinforced by hackathons and hands-on certifications.",
      educationTitle: "Education",
      education: {
        university:
          "University of Information Technology – VNU-HCM (UIT)",
        faculty: "Faculty of Information Science and Engineering",
        major: "Information Technology",
        period: "2025 – Present",
        gpaLabel: "Cumulative GPA",
        gpaValue: "8.35/10.0",
        highlightLabel: "Highlight",
        highlightValue: "Object-Oriented Programming (9.5/10)",
        foundationsLabel: "Core CS Foundations",
        foundations: [
          "Data Structures & Algorithms",
          "OOP",
          "Databases",
          "Computer Networks",
          "Computer Organization & Architecture",
        ],
      },
      competitionsTitle: "Activities & Competitions",
      competitions: [
        {
          name: "MoMo Tech Contest 2026",
          year: "2026",
          focus: "AI Vision & Fintech Merchant Copilot",
        },
        {
          name: "Replit 10 Year Buildathon 2025",
          year: "2025",
          focus: "Rapid AI Product Prototyping",
        },
        {
          name: "AI Riser Vietnam 2026",
          year: "2026",
          focus: "Applied AI Systems",
        },
        {
          name: "CodeTour 2026",
          year: "2026",
          focus: "Competitive Problem Solving",
        },
        {
          name: "DevFest Google Cloud 2026",
          year: "2026",
          focus: "Cloud & Gemini Ecosystem",
        },
      ],
      certificationsTitle: "Certifications",
      certifications: [
        {
          title: "Generative AI & Responsible AI",
          issuer: "Coursera",
          date: "2025–2026",
        },
        {
          title: "Gemini Certified Student",
          issuer: "Google for Education",
          date: "12/2025",
        },
        {
          title: "Docker Mastery (Thành Thạo Docker)",
          issuer: "Udemy",
          date: "11/2026",
        },
        {
          title: "Git & GitHub Mastery (Làm Chủ Git & GitHub)",
          issuer: "Udemy",
          date: "10/2025",
        },
      ],
    },
    contactFinale: {
      eyebrow: "CONTACT & RESUME",
      headlineLine1: "Ready to build",
      headlineLine2Italic: "with your AI team.",
      subtitle:
        "Open to AI Systems, Applied AI, and AI Healthcare Engineering internships — focused on reliable execution and privacy-first design.",
      cvLabel: "Download CV (PDF)",
      cvHref: "/DangHoangAnhDuy_CV.pdf",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      emailLabel: "Email",
      email: "duydang.work.dev@gmail.com",
      phoneLabel: "Phone",
      phone: "0356 999 730",
      githubLabel: "GitHub",
      githubUrl: "https://github.com/Duy-D3v",
      githubHandle: "github.com/Duy-D3v",
      locationLabel: "Location",
      location: "District 12, HCMC",
      footerLine: "Đặng Hoàng Anh Duy • portfolio.duydev.cloud",
    },
  },
};

export function resolveConciergeQuery(
  rawQuery: string,
  locale: Locale,
  chipId?: string
): ConciergeAnswer {
  const q = rawQuery.trim().toLowerCase();
  const isVi = locale === "vi";

  if (!q && !chipId) {
    return PORTFOLIO_DATA[locale].concierge.defaultAnswer;
  }

  if (
    chipId === "projects" ||
    /dự án|project|tóm tắt|summarize|3 dự án|flagship/.test(q)
  ) {
    return isVi
      ? {
          id: "projects-summary",
          badge: "3 DỰ ÁN TIÊU BIỂU",
          title: "Merchant AI Copilot, DuyDev Studio & DanDan",
          summary:
            "Bộ ba sản phẩm bao phủ từ AI Vision xác thực giao dịch, hạ tầng xử lý tệp Docker tự host đến suy luận ONNX cục bộ bảo vệ PII.",
          bullets: [
            "01 / Merchant AI Copilot (MoMo Tech Contest 2026): Kiểm tra biên lai chuyển khoản bằng AI Vision & lên đơn đa phương thức.",
            "02 / DuyDev Studio (09–12/2026): 65+ công cụ file/PDF/QR chạy Python, Fastify, Redis trên Ubuntu Docker & Tailscale VPN.",
            "03 / DanDan (11–12/2026): ONNX Runtime Web lọc lừa đảo & ẩn danh PII trên trình duyệt trước Gemini API + Calendar/Gmail sync.",
          ],
          actionLabel: "Xem Act 3: Dự án",
          actionType: "scroll",
          actionTarget: "projects",
        }
      : {
          id: "projects-summary",
          badge: "3 FLAGSHIP BUILDS",
          title: "Merchant AI Copilot, DuyDev Studio & DanDan",
          summary:
            "Spans AI Vision receipt verification, self-hosted Dockerized document tooling, and browser-local ONNX privacy filters.",
          bullets: [
            "01 / Merchant AI Copilot (MoMo Tech Contest 2026): AI Vision bank-transfer receipt checks & multimodal order creation.",
            "02 / DuyDev Studio (09–12/2026): 65+ file/PDF/QR workflows on Python, Fastify, Redis & Ubuntu Docker via Tailscale VPN.",
            "03 / DanDan (11–12/2026): In-browser ONNX scam detection & PII anonymization before Gemini API + Calendar/Gmail sync.",
          ],
          actionLabel: "Jump to Projects",
          actionType: "scroll",
          actionTarget: "projects",
        };
  }

  if (
    chipId === "agent-onnx" ||
    /onnx|agent|mcp|pii|privacy|healthcare|y tế|cục bộ|bảo mật|codex|antigravity/.test(
      q
    )
  ) {
    return isVi
      ? {
          id: "agent-onnx",
          badge: "AI AGENT & LOCAL ONNX",
          title: "Điều phối Multi-Agent & Bảo mật ONNX trình duyệt",
          summary:
            "Kết hợp Prompt & Context Engineering, MCP và viết Agent Skills Rules cùng mô hình ONNX chạy tại biên để bảo vệ dữ liệu nhạy cảm cho AI Healthcare & Applied AI.",
          bullets: [
            "ONNX Runtime Web (DanDan): Phát hiện lừa đảo và ẩn danh PII ngay trên trình duyệt trước khi gửi prompt lên Gemini API.",
            "AI Agent Stack: Prompt & Context Engineering, MCP, Agent Skills Rules, Multi-Agent Orchestration với Antigravity & Codex.",
            "AI Vision Verification (Merchant AI Copilot): Đối soát trường biên lai và chỉ dấu chỉnh sửa/làm giả.",
          ],
          actionLabel: "Mở chi tiết DanDan",
          actionType: "open-project",
          actionTarget: "dandan-ai",
        }
      : {
          id: "agent-onnx",
          badge: "AI AGENT & LOCAL ONNX",
          title: "Multi-Agent Orchestration & In-Browser ONNX",
          summary:
            "Pairs Prompt & Context Engineering, MCP, and Agent Skills Rules with browser-local ONNX inference for privacy-critical AI Healthcare & Applied AI workflows.",
          bullets: [
            "ONNX Runtime Web (DanDan): Client-side scam flagging and PII redaction before calling Gemini API.",
            "Agent Tooling: Prompt & Context Engineering, MCP, Agent Skills Rules, Multi-Agent Orchestration, Antigravity & Codex.",
            "AI Vision Pipeline (Merchant AI Copilot): Receipt field extraction and tampering checks.",
          ],
          actionLabel: "Inspect DanDan",
          actionType: "open-project",
          actionTarget: "dandan-ai",
        };
  }

  if (/momo|merchant|vision|biên lai|receipt|copilot/.test(q)) {
    return isVi
      ? {
          id: "merchant-detail",
          badge: "MOMO TECH CONTEST 2026",
          title: "Merchant AI Copilot – Trợ lý bán hàng",
          summary:
            "Xây dựng với Next.js, TypeScript, Supabase và AI Vision để xác thực biên lai chuyển khoản và tạo đơn đa phương thức.",
          bullets: [
            "Trích xuất số tiền, mã giao dịch, mốc thời gian và phát hiện dấu hiệu làm giả trước khi chốt đơn.",
            "Hỗ trợ tạo đơn từ văn bản tự nhiên, giọng nói và ảnh viết tay.",
          ],
          actionLabel: "Mở chi tiết dự án 01",
          actionType: "open-project",
          actionTarget: "merchant-ai-copilot",
        }
      : {
          id: "merchant-detail",
          badge: "MOMO TECH CONTEST 2026",
          title: "Merchant AI Copilot",
          summary:
            "Built with Next.js, TypeScript, Supabase, and AI Vision for bank-transfer receipt verification and multimodal ordering.",
          bullets: [
            "Extracts amount, transaction ID, timestamp, and tampering indicators prior to confirmation.",
            "Supports natural text, voice, and handwritten order images.",
          ],
          actionLabel: "Inspect Project 01",
          actionType: "open-project",
          actionTarget: "merchant-ai-copilot",
        };
  }

  if (/studio|duydev|docker|ubuntu|tailscale|fastify|redis|pdf/.test(q)) {
    return isVi
      ? {
          id: "studio-detail",
          badge: "SELF-HOSTED UBUNTU & DOCKER",
          title: "DuyDev Studio – Bộ công cụ tài liệu & tệp tin",
          summary:
            "65+ quy trình xử lý file, gộp/nén/mã hóa PDF, QR và media tự vận hành trên Ubuntu Server bằng Docker & Tailscale VPN.",
          bullets: [
            "Stack: Python, Fastify, Redis, Docker, Ubuntu Linux, Tailscale VPN.",
            "Triển khai thực tế tại studio.duydev.cloud.",
          ],
          actionLabel: "Mở chi tiết dự án 02",
          actionType: "open-project",
          actionTarget: "duydev-studio",
        }
      : {
          id: "studio-detail",
          badge: "SELF-HOSTED UBUNTU & DOCKER",
          title: "DuyDev Studio",
          summary:
            "65+ file conversions, PDF merge/compress/encrypt, QR & media tools self-hosted on Ubuntu via Docker & Tailscale VPN.",
          bullets: [
            "Stack: Python, Fastify, Redis, Docker, Ubuntu Linux, Tailscale VPN.",
            "Live at studio.duydev.cloud.",
          ],
          actionLabel: "Inspect Project 02",
          actionType: "open-project",
          actionTarget: "duydev-studio",
        };
  }

  if (
    chipId === "credentials" ||
    /học vấn|chứng chỉ|gpa|uit|oop|education|cert|coursera|udemy|gemini|buildathon|codetour|devfest/.test(
      q
    )
  ) {
    return isVi
      ? {
          id: "credentials-summary",
          badge: "UIT • GPA 8.35/10.0",
          title: "Học vấn, Cuộc thi & Chứng chỉ",
          summary:
            "Sinh viên Khoa Khoa học và Kỹ thuật Thông tin – UIT (2025 – Hiện tại), điểm nổi bật Lập trình hướng đối tượng (9.5/10).",
          bullets: [
            "Nền tảng: Cấu trúc dữ liệu & Giải thuật, OOP, Cơ sở dữ liệu, Mạng máy tính, Tổ chức & Cấu trúc máy tính.",
            "Cuộc thi: MoMo Tech Contest 2026, Replit 10 Year Buildathon 2025, AI Riser Vietnam 2026, CodeTour 2026, DevFest Google Cloud 2026.",
            "Chứng chỉ: Generative AI & Responsible AI (Coursera), Gemini Certified Student (Google), Thành Thạo Docker & Làm Chủ Git & GitHub (Udemy).",
          ],
          actionLabel: "Xem Act 5: Học vấn",
          actionType: "scroll",
          actionTarget: "credentials",
        }
      : {
          id: "credentials-summary",
          badge: "UIT • GPA 8.35/10.0",
          title: "Education, Competitions & Certifications",
          summary:
            "Faculty of Information Science & Engineering at UIT – VNU-HCM (2025–Present), with OOP 9.5/10.",
          bullets: [
            "Foundations: DSA, OOP, Databases, Computer Networks, Computer Organization & Architecture.",
            "Events: MoMo Tech Contest 2026, Replit 10 Year Buildathon 2025, AI Riser Vietnam 2026, CodeTour 2026, DevFest Google Cloud 2026.",
            "Certs: Generative AI & Responsible AI (Coursera), Gemini Certified Student (Google), Docker Mastery & Git/GitHub Mastery (Udemy).",
          ],
          actionLabel: "View Credentials",
          actionType: "scroll",
          actionTarget: "credentials",
        };
  }

  if (
    chipId === "contact" ||
    /liên hệ|contact|email|phone|sđt|cv|github|tuyển|hire|quận 12/.test(q)
  ) {
    return isVi
      ? {
          id: "contact-summary",
          badge: "LIÊN HỆ & TẢI CV",
          title: "Thông tin kết nối trực tiếp",
          summary:
            "Hiện đang học tập và làm việc tại Quận 12, TP.HCM; sẵn sàng trao đổi cơ hội AI Systems, Applied AI & AI Healthcare.",
          bullets: [
            "Email: duydang.work.dev@gmail.com • Điện thoại: 0356 999 730",
            "GitHub: https://github.com/Duy-D3v • Domain: portfolio.duydev.cloud",
            "Tải CV PDF trực tiếp qua nút Tải CV (PDF).",
          ],
          actionLabel: "Đi tới Liên hệ",
          actionType: "scroll",
          actionTarget: "contact",
        }
      : {
          id: "contact-summary",
          badge: "CONTACT & RESUME",
          title: "Direct Contact Channels",
          summary:
            "Based in District 12, HCMC; open to AI Systems, Applied AI & AI Healthcare Engineering collaborations.",
          bullets: [
            "Email: duydang.work.dev@gmail.com • Phone: 0356 999 730",
            "GitHub: https://github.com/Duy-D3v • Domain: portfolio.duydev.cloud",
            "Resume PDF available via Download CV (PDF).",
          ],
          actionLabel: "Jump to Contact",
          actionType: "scroll",
          actionTarget: "contact",
        };
  }

  return isVi
    ? {
        id: "matched-fallback",
        badge: "GỢI Ý HỒ SƠ",
        title: `Kết quả cho “${rawQuery.trim().slice(0, 46)}”`,
        summary:
          "Hồ sơ của Đặng Hoàng Anh Duy tập trung vào AI Vision, ONNX cục bộ trên trình duyệt, Multi-Agent Orchestration và hạ tầng Docker/Next.js.",
        bullets: [
          "3 dự án trọng điểm: Merchant AI Copilot, DuyDev Studio, DanDan.",
          "Kỹ năng cốt lõi: Python, C++, SQL, Next.js, Docker, MCP & Agent Skills Rules.",
          "UIT – ĐHQG-TP.HCM (GPA 8.35/10.0, OOP 9.5/10).",
        ],
        actionLabel: "Xem Năng lực kỹ thuật",
        actionType: "scroll",
        actionTarget: "skills",
      }
    : {
        id: "matched-fallback",
        badge: "PROFILE MATCH",
        title: `Results for “${rawQuery.trim().slice(0, 46)}”`,
        summary:
          "Đặng Hoàng Anh Duy focuses on AI Vision verification, browser-local ONNX privacy filters, Multi-Agent workflows, and Next.js/Docker infrastructure.",
        bullets: [
          "3 flagship builds: Merchant AI Copilot, DuyDev Studio, DanDan.",
          "Core stack: Python, C++, SQL, Next.js, Docker, MCP & Agent Skills Rules.",
          "UIT – VNU-HCM (GPA 8.35/10.0, OOP 9.5/10).",
        ],
        actionLabel: "View Skills Constellation",
        actionType: "scroll",
        actionTarget: "skills",
      };
}
