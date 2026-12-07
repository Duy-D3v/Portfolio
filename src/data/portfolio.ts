export type Locale = "vi" | "en";

export interface ProjectItem {
  id: string;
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
  accentTone: "cobalt" | "cyan" | "indigo";
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
  spanClass: string;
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

export interface AssistantPromptChip {
  id: string;
  label: string;
  query: string;
}

export interface AssistantInsight {
  id: string;
  badge: string;
  title: string;
  summary: string;
  bullets: string[];
  actionLabel?: string;
  actionType?: "open-project" | "scroll";
  actionTarget?: string;
}

export interface PortfolioContent {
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
  hero: {
    greetingPrefix: string;
    name: string;
    roleBadge: string;
    positioning: string;
    primaryCta: string;
    secondaryCta: string;
    githubCta: string;
    metaFacts: { label: string; value: string }[];
  };
  assistant: {
    title: string;
    subtitle: string;
    statusIdle: string;
    statusThinking: string;
    statusReady: string;
    inputPlaceholder: string;
    sendLabel: string;
    chips: AssistantPromptChip[];
    defaultInsight: AssistantInsight;
  };
  projectsSection: {
    title: string;
    subtitle: string;
    inspectLabel: string;
    liveLabel: string;
    githubLabel: string;
    drawerArchitectureTitle: string;
    drawerCapabilitiesTitle: string;
    drawerCloseLabel: string;
  };
  projects: ProjectItem[];
  skillsSection: {
    title: string;
    subtitle: string;
    groups: SkillGroup[];
  };
  credentialsSection: {
    title: string;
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
  contactSection: {
    title: string;
    subtitle: string;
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
    cvLabel: string;
    cvHref: string;
  };
  footer: {
    tagline: string;
  };
}

export const PORTFOLIO_DATA: Record<Locale, PortfolioContent> = {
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
    hero: {
      greetingPrefix: "Xin chào, mình là",
      name: "Đặng Hoàng Anh Duy",
      roleBadge: "AI Systems & Agent Engineer • UIT IT Student (GPA 8.35/10)",
      positioning:
        "Sinh viên năm hai ngành Công nghệ Thông tin tại UIT – ĐHQG-TP.HCM. Mình xây dựng các sản phẩm web AI thực chiến, AI chạy cục bộ ưu tiên quyền riêng tư (ONNX), xác thực bằng AI Vision và quy trình điều phối Multi-Agent — hướng tới các đội ngũ AI Healthcare & Applied AI.",
      primaryCta: "Khám phá 3 dự án tiêu biểu",
      secondaryCta: "Tải CV (PDF)",
      githubCta: "GitHub @Duy-D3v",
      metaFacts: [
        { label: "Đơn vị", value: "UIT – ĐHQG-TP.HCM" },
        { label: "GPA tích lũy", value: "8.35 / 10.0" },
        { label: "Khu vực", value: "Quận 12, TP.HCM" },
      ],
    },
    assistant: {
      title: "Ask Duy's AI Assistant",
      subtitle: "Tra cứu nhanh hồ sơ kỹ thuật & dự án theo ngữ cảnh",
      statusIdle: "Sẵn sàng",
      statusThinking: "Đang tổng hợp...",
      statusReady: "Đã phân tích",
      inputPlaceholder: "Nhập từ khóa: ONNX, AI Vision, Docker, GPA...",
      sendLabel: "Gửi câu hỏi",
      chips: [
        {
          id: "projects",
          label: "Tóm tắt 3 dự án AI nổi bật",
          query: "Tóm tắt 3 dự án AI nổi bật",
        },
        {
          id: "agent-onnx",
          label: "Kinh nghiệm AI Agent & ONNX cục bộ",
          query: "Kinh nghiệm AI Agent & ONNX cục bộ",
        },
        {
          id: "credentials",
          label: "Học vấn, giải thưởng & chứng chỉ",
          query: "Học vấn, giải thưởng & chứng chỉ",
        },
        {
          id: "contact",
          label: "Thông tin liên hệ & ứng tuyển",
          query: "Thông tin liên hệ & ứng tuyển",
        },
      ],
      defaultInsight: {
        id: "overview",
        badge: "Hồ sơ cốt lõi",
        title: "AI Systems & Applied Privacy Engineering",
        summary:
          "Chọn một gợi ý bên trên hoặc nhập từ khóa để xem phân tích nhanh về dự án AI Vision, bảo mật ONNX trên trình duyệt và hạ tầng tự vận hành.",
        bullets: [
          "Merchant AI Copilot: Xác thực biên lai chuyển khoản bằng AI Vision & tạo đơn đa phương thức.",
          "DanDan AI: Chạy mô hình ONNX trực tiếp trên trình duyệt để lọc tin nhắn lừa đảo và ẩn danh PII.",
          "DuyDev Studio: 65+ công cụ xử lý tài liệu tự host trên Ubuntu Server + Docker + Tailscale VPN.",
        ],
        actionLabel: "Xem các dự án",
        actionType: "scroll",
        actionTarget: "projects",
      },
    },
    projectsSection: {
      title: "Dự án AI & Hệ thống tiêu biểu",
      subtitle:
        "Các sản phẩm được thiết kế từ bài toán thực tế, ưu tiên độ tin cậy xác thực, bảo vệ dữ liệu người dùng và khả năng triển khai hoàn chỉnh.",
      inspectLabel: "Chi tiết kiến trúc",
      liveLabel: "Trải nghiệm Live",
      githubLabel: "GitHub",
      drawerArchitectureTitle: "Kiến trúc & Điểm nhấn kỹ thuật",
      drawerCapabilitiesTitle: "Chức năng đã kiểm chứng",
      drawerCloseLabel: "Đóng ngăn chi tiết",
    },
    projects: [
      {
        id: "merchant-ai-copilot",
        title: "Merchant AI Copilot",
        subtitle: "Trợ lý bán hàng đa phương thức",
        context: "MoMo Tech Contest 2026",
        period: "11/2026",
        stack: ["Next.js", "TypeScript", "Supabase", "AI Vision"],
        liveUrl: "https://merchant-ai-copilot.vercel.app",
        githubUrl: "https://github.com/Duy-D3v",
        summary:
          "Trợ lý vận hành cho tiểu thương tích hợp AI Vision kiểm tra biên lai chuyển khoản ngân hàng trước khi xác nhận đơn và khởi tạo đơn hàng đa phương thức từ văn bản tự nhiên, giọng nói và ảnh viết tay.",
        highlights: [
          "Xác thực biên lai chuyển khoản bằng AI Vision: trích xuất số tiền, mã giao dịch, mốc thời gian và phát hiện dấu hiệu chỉnh sửa/làm giả trước khi chốt đơn.",
          "Tạo đơn hàng đa phương thức từ câu lệnh ngôn ngữ tự nhiên, giọng nói và ảnh ghi chú viết tay.",
          "Đồng bộ trạng thái đơn và lịch sử đối soát tức thì trên Supabase cùng giao diện TypeScript tối ưu thao tác nhanh.",
        ],
        architectureNote:
          "Pipeline tách lớp giữa bước phân tích thị giác biên lai và bước đối chiếu chỉ số gian lận, giảm rủi ro xác nhận nhầm trong giờ cao điểm.",
        accentTone: "cobalt",
      },
      {
        id: "duydev-studio",
        title: "DuyDev Studio",
        subtitle: "Bộ công cụ xử lý tài liệu & tệp tin",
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
          "Nền tảng hợp nhất hơn 65 quy trình chuyển đổi định dạng tệp, gộp/nén/mã hóa PDF, tạo và quét mã QR cùng bộ tiện ích media đa nền tảng; đóng gói container và tự vận hành trên máy chủ Ubuntu cá nhân.",
        highlights: [
          "Hơn 65 tác vụ xử lý đa định dạng: chuyển đổi tài liệu, gộp, nén và đặt mật khẩu mã hóa PDF an toàn.",
          "Tích hợp trình tạo & quét mã QR cùng các workflow xử lý media đa nền tảng qua hàng đợi Redis.",
          "Container hóa bằng Docker trên Ubuntu Linux và kết nối bảo mật qua Tailscale VPN tại studio.duydev.cloud.",
        ],
        architectureNote:
          "Fastify điều phối API tốc độ cao kết hợp worker Python và hàng đợi Redis, tách biệt môi trường thực thi qua Docker container.",
        accentTone: "cyan",
      },
      {
        id: "dandan-ai",
        title: "DanDan",
        subtitle: "Trợ lý AI cá nhân ưu tiên quyền riêng tư",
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
          "Trợ lý AI cá nhân kết hợp mô hình ONNX chạy trực tiếp trên trình duyệt để cảnh báo lừa đảo và ẩn danh dữ liệu định danh (PII) trước khi gửi lên API đám mây, kèm OCR hóa đơn chi tiêu và đồng bộ hai chiều Google Calendar & Gmail.",
        highlights: [
          "Mô hình ONNX Runtime Web chạy cục bộ ngay trên trình duyệt để phát hiện tin nhắn lừa đảo và che mờ/ẩn danh PII trước khi gọi Gemini API.",
          "Ghi nhận chi tiêu tự động qua OCR hóa đơn và lưu trữ có cấu trúc trên Supabase.",
          "Xác thực Google OAuth và đồng bộ hai chiều lịch trình Google Calendar & hộp thư Gmail.",
        ],
        architectureNote:
          "Thiết kế Privacy-by-Default rất phù hợp với các bài toán AI Healthcare & dữ liệu nhạy cảm: dữ liệu nhạy cảm được lọc cục bộ trước khi rời thiết bị.",
        accentTone: "indigo",
      },
    ],
    skillsSection: {
      title: "Năng lực kỹ thuật & Hạ tầng",
      subtitle:
        "Tập trung vào kiến trúc AI Agent, xử lý ngôn ngữ cốt lõi và vận hành dịch vụ thực tế từ local container đến cloud.",
      groups: [
        {
          id: "agent-engineering",
          title: "AI Agent Engineering",
          description:
            "Thiết kế ngữ cảnh, chuẩn hóa công cụ và điều phối nhiều agent phối hợp hoàn thành tác vụ phức tạp.",
          items: [
            "Prompt & Context Engineering",
            "MCP",
            "Agent Skills Rules",
            "Multi-Agent Orchestration",
            "Antigravity",
            "Codex",
          ],
          spanClass: "lg:col-span-7",
        },
        {
          id: "core-languages",
          title: "Core Languages",
          description:
            "Nền tảng lập trình hệ thống, cấu trúc dữ liệu, truy vấn quan hệ và phát triển web.",
          items: ["Python", "C++", "SQL", "HTML", "JavaScript"],
          spanClass: "lg:col-span-5",
        },
        {
          id: "deployment-infra",
          title: "Deployment & Infrastructure",
          description:
            "Triển khai full-stack từ serverless trên Vercel đến máy chủ Ubuntu tự host qua Docker & VPN.",
          items: [
            "Next.js",
            "Supabase",
            "Docker",
            "Ubuntu Linux",
            "Tailscale VPN",
            "Vercel",
          ],
          spanClass: "lg:col-span-5",
        },
        {
          id: "tools-language",
          title: "Tools & Language",
          description:
            "Công cụ quản lý mã nguồn, thiết kế giao diện, kiểm thử API và ngoại ngữ chuyên ngành.",
          items: [
            "Git / GitHub",
            "VS Code",
            "Figma",
            "Postman",
            "Excel",
            "Tiếng Anh (đọc hiểu tài liệu kỹ thuật)",
          ],
          spanClass: "lg:col-span-7",
        },
      ],
    },
    credentialsSection: {
      title: "Học vấn, Cuộc thi & Chứng chỉ",
      subtitle:
        "Nền tảng khoa học máy tính vững chắc tại UIT cùng quá trình kiểm chứng qua hackathon và chứng chỉ chuyên môn.",
      educationTitle: "Học vấn đại học",
      education: {
        university:
          "Trường Đại học Công nghệ Thông tin – ĐHQG-TP.HCM (UIT)",
        faculty: "Khoa Khoa học và Kỹ thuật Thông tin",
        major: "Ngành Công nghệ Thông tin",
        period: "2025 – Hiện tại",
        gpaLabel: "GPA tích lũy",
        gpaValue: "8.35/10.0",
        highlightLabel: "Điểm nổi bật",
        highlightValue: "Lập trình hướng đối tượng (9.5/10)",
        foundationsLabel: "Môn nền tảng",
        foundations: [
          "DSA",
          "OOP",
          "Databases",
          "Computer Networks",
          "Computer Architecture",
        ],
      },
      competitionsTitle: "Cuộc thi & Sự kiện",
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
      certificationsTitle: "Chứng chỉ chuyên môn",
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
    contactSection: {
      title: "Kết nối & Hợp tác",
      subtitle:
        "Sẵn sàng trao đổi về vị trí Thực tập sinh / Junior AI Systems, Applied AI hoặc AI Healthcare Engineering.",
      copyLabel: "Sao chép",
      copiedLabel: "Đã chép",
      emailLabel: "Email",
      email: "duydang.work.dev@gmail.com",
      phoneLabel: "Điện thoại",
      phone: "0356 999 730",
      githubLabel: "GitHub",
      githubUrl: "https://github.com/Duy-D3v",
      githubHandle: "github.com/Duy-D3v",
      locationLabel: "Địa điểm",
      location: "Quận 12, TP.HCM",
      cvLabel: "Tải CV (PDF)",
      cvHref: "/DangHoangAnhDuy_CV.pdf",
    },
    footer: {
      tagline: "Đặng Hoàng Anh Duy • Spatial Liquid Glass Portfolio",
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
      soundOn: "Mute micro-audio",
      soundOff: "Enable micro-audio",
    },
    hero: {
      greetingPrefix: "Hello, I'm",
      name: "Đặng Hoàng Anh Duy",
      roleBadge: "AI Systems & Agent Engineer • UIT IT Student (GPA 8.35/10)",
      positioning:
        "Second-year IT student at UIT – VNU-HCM building practical AI web products, privacy-first on-device AI (ONNX), AI Vision verification, and multi-agent workflows — tailored for AI Healthcare & Applied AI teams.",
      primaryCta: "Explore Flagship Projects",
      secondaryCta: "Download CV (PDF)",
      githubCta: "GitHub @Duy-D3v",
      metaFacts: [
        { label: "University", value: "UIT – VNU-HCM" },
        { label: "Cumulative GPA", value: "8.35 / 10.0" },
        { label: "Location", value: "District 12, HCMC" },
      ],
    },
    assistant: {
      title: "Ask Duy's AI Assistant",
      subtitle: "Instant context retrieval across projects, ONNX & credentials",
      statusIdle: "Ready",
      statusThinking: "Synthesizing...",
      statusReady: "Verified",
      inputPlaceholder: "Ask keyword: ONNX, AI Vision, Docker, GPA...",
      sendLabel: "Run query",
      chips: [
        {
          id: "projects",
          label: "Summarize top 3 AI projects",
          query: "Summarize top 3 AI projects",
        },
        {
          id: "agent-onnx",
          label: "AI Agent & on-device ONNX experience",
          query: "AI Agent & on-device ONNX experience",
        },
        {
          id: "credentials",
          label: "Education, competitions & certifications",
          query: "Education, competitions & certifications",
        },
        {
          id: "contact",
          label: "Contact & hiring info",
          query: "Contact & hiring info",
        },
      ],
      defaultInsight: {
        id: "overview",
        badge: "Core Snapshot",
        title: "AI Systems & Applied Privacy Engineering",
        summary:
          "Pick a prompt chip above or type a keyword to inspect AI Vision verification, browser-local ONNX privacy filters, and self-hosted infrastructure.",
        bullets: [
          "Merchant AI Copilot: AI Vision bank-transfer receipt verification & multimodal order creation.",
          "DanDan: Browser-local ONNX models flagging scam messages and anonymizing PII before cloud calls.",
          "DuyDev Studio: 65+ document & media workflows self-hosted on Ubuntu via Docker & Tailscale VPN.",
        ],
        actionLabel: "Jump to projects",
        actionType: "scroll",
        actionTarget: "projects",
      },
    },
    projectsSection: {
      title: "Flagship AI & Systems Projects",
      subtitle:
        "Production-minded products focused on multimodal verification, client-side PII protection, and reliable self-hosted infrastructure.",
      inspectLabel: "Architecture Details",
      liveLabel: "Live Demo",
      githubLabel: "GitHub",
      drawerArchitectureTitle: "Architecture & Engineering Notes",
      drawerCapabilitiesTitle: "Verified Capabilities",
      drawerCloseLabel: "Close details drawer",
    },
    projects: [
      {
        id: "merchant-ai-copilot",
        title: "Merchant AI Copilot",
        subtitle: "Multimodal Sales Copilot",
        context: "MoMo Tech Contest 2026",
        period: "11/2026",
        stack: ["Next.js", "TypeScript", "Supabase", "AI Vision"],
        liveUrl: "https://merchant-ai-copilot.vercel.app",
        githubUrl: "https://github.com/Duy-D3v",
        summary:
          "AI-powered merchant assistant performing AI Vision bank-transfer receipt verification before confirmation alongside multimodal order creation from natural text, voice, and handwritten photos.",
        highlights: [
          "AI Vision bank-transfer receipt verification: extracts amount, transaction ID, timestamp, and forgery/tampering indicators prior to confirmation.",
          "Multimodal order creation supporting natural language text, voice input, and handwritten order photos.",
          "Real-time reconciliation state backed by Supabase and type-safe TypeScript workflows.",
        ],
        architectureNote:
          "Separates OCR field extraction from tampering heuristics so merchants catch edited screenshots before fulfilling orders.",
        accentTone: "cobalt",
      },
      {
        id: "duydev-studio",
        title: "DuyDev Studio",
        subtitle: "Document & File Processing Suite",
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
          "65+ multi-format file conversion, PDF merge/compress/encrypt, QR generator/scanner, and multi-platform media utility workflows; containerized and self-hosted on a personal Ubuntu server via Docker & Tailscale VPN.",
        highlights: [
          "65+ multi-format file conversions plus PDF merge, compression, and password encryption.",
          "Built-in QR generator/scanner and multi-platform media processing queues powered by Redis.",
          "Containerized with Docker on Ubuntu Linux and securely routed via Tailscale VPN at studio.duydev.cloud.",
        ],
        architectureNote:
          "High-throughput Fastify API gateway dispatching isolated Python worker jobs over Redis queues inside Docker containers.",
        accentTone: "cyan",
      },
      {
        id: "dandan-ai",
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
          "On-device ONNX models running directly in the browser to flag scam messages and anonymize PII before calling cloud APIs, paired with OCR expense receipt logging and two-way Google Calendar & Gmail sync.",
        highlights: [
          "Runs ONNX Runtime Web models locally in the browser to detect scam text and redact PII before invoking Gemini API.",
          "Automated OCR expense receipt logging persisted to Supabase.",
          "Authenticated via Google OAuth with two-way Google Calendar and Gmail synchronization.",
        ],
        architectureNote:
          "Privacy-first local inference layer directly applicable to AI Healthcare and sensitive personal data pipelines.",
        accentTone: "indigo",
      },
    ],
    skillsSection: {
      title: "Skills & Engineering Matrix",
      subtitle:
        "Focused on AI Agent orchestration, core systems languages, and end-to-end deployment across Vercel and self-hosted Docker.",
      groups: [
        {
          id: "agent-engineering",
          title: "AI Agent Engineering",
          description:
            "Context structuring, tool protocols, and coordinated multi-agent execution.",
          items: [
            "Prompt & Context Engineering",
            "MCP",
            "Agent Skills Rules",
            "Multi-Agent Orchestration",
            "Antigravity",
            "Codex",
          ],
          spanClass: "lg:col-span-7",
        },
        {
          id: "core-languages",
          title: "Core Languages",
          description:
            "Systems programming, data structures, relational querying, and web development.",
          items: ["Python", "C++", "SQL", "HTML", "JavaScript"],
          spanClass: "lg:col-span-5",
        },
        {
          id: "deployment-infra",
          title: "Deployment & Infrastructure",
          description:
            "Full-stack shipping from serverless Vercel builds to Dockerized Ubuntu servers over Tailscale VPN.",
          items: [
            "Next.js",
            "Supabase",
            "Docker",
            "Ubuntu Linux",
            "Tailscale VPN",
            "Vercel",
          ],
          spanClass: "lg:col-span-5",
        },
        {
          id: "tools-language",
          title: "Tools & Language",
          description:
            "Source control, UI prototyping, API testing, and technical English fluency.",
          items: [
            "Git / GitHub",
            "VS Code",
            "Figma",
            "Postman",
            "Excel",
            "English (technical documentation reading)",
          ],
          spanClass: "lg:col-span-7",
        },
      ],
    },
    credentialsSection: {
      title: "Education, Competitions & Certifications",
      subtitle:
        "Strong CS fundamentals at UIT – VNU-HCM validated through competitions and applied certifications.",
      educationTitle: "Education",
      education: {
        university:
          "University of Information Technology – VNU-HCM (UIT)",
        faculty: "Faculty of Information Science and Engineering",
        major: "Information Technology",
        period: "2025 – Present",
        gpaLabel: "Cumulative GPA",
        gpaValue: "8.35/10.0",
        highlightLabel: "Course Highlight",
        highlightValue: "Object-Oriented Programming (9.5/10)",
        foundationsLabel: "CS Foundations",
        foundations: [
          "DSA",
          "OOP",
          "Databases",
          "Computer Networks",
          "Computer Architecture",
        ],
      },
      competitionsTitle: "Competitions & Events",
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
    contactSection: {
      title: "Spatial Contact Dock",
      subtitle:
        "Open to AI Systems, Applied AI, or AI Healthcare Engineering internships and collaborative builds.",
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
      cvLabel: "Download CV (PDF)",
      cvHref: "/DangHoangAnhDuy_CV.pdf",
    },
    footer: {
      tagline: "Đặng Hoàng Anh Duy • Spatial Liquid Glass Portfolio",
    },
  },
};

export function resolveAssistantQuery(
  rawQuery: string,
  locale: Locale,
  chipId?: string
): AssistantInsight {
  const q = rawQuery.trim().toLowerCase();
  const isVi = locale === "vi";

  if (!q && !chipId) {
    return PORTFOLIO_DATA[locale].assistant.defaultInsight;
  }

  if (
    chipId === "projects" ||
    /dự án|project|summary|tóm tắt|3 dự án|flagship|nổi bật/.test(q)
  ) {
    return isVi
      ? {
          id: "projects-summary",
          badge: "3 Dự án AI & Hệ thống",
          title: "Tổng hợp 3 sản phẩm thực chiến",
          summary:
            "Mỗi dự án giải quyết một bài toán rõ ràng: xác thực gian lận tài chính bằng AI Vision, xử lý tệp tin tự vận hành và bảo mật dữ liệu AI trên trình duyệt.",
          bullets: [
            "Merchant AI Copilot (MoMo Tech Contest 2026): AI Vision kiểm tra biên lai chuyển khoản & lên đơn đa phương thức.",
            "DuyDev Studio (09–12/2026): 65+ quy trình xử lý file/PDF/QR chạy Python + Fastify + Redis trên Docker Ubuntu.",
            "DanDan AI (11–12/2026): ONNX Runtime Web lọc lừa đảo & ẩn danh PII cục bộ trước Gemini API + Calendar/Gmail sync.",
          ],
          actionLabel: "Đi tới mục Dự án",
          actionType: "scroll",
          actionTarget: "projects",
        }
      : {
          id: "projects-summary",
          badge: "Top 3 Projects",
          title: "Summary of Flagship AI & Systems Builds",
          summary:
            "Each project targets a concrete engineering need: AI Vision receipt fraud checks, self-hosted document pipelines, and browser-local PII redaction.",
          bullets: [
            "Merchant AI Copilot (MoMo Tech Contest 2026): AI Vision receipt verification & multimodal order intake.",
            "DuyDev Studio (09–12/2026): 65+ file/PDF/QR workflows powered by Python, Fastify, Redis & Docker on Ubuntu.",
            "DanDan (11–12/2026): Browser-local ONNX scam detection & PII anonymization before Gemini API + Calendar/Gmail sync.",
          ],
          actionLabel: "Explore Projects",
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
          badge: "AI Agent & Privacy ONNX",
          title: "Kiến trúc Multi-Agent & Suy luận ONNX cục bộ",
          summary:
            "Kinh nghiệm kết hợp Prompt & Context Engineering, MCP và Agent Skills Rules cùng mô hình ONNX chạy trực tiếp trên trình duyệt để bảo vệ dữ liệu nhạy cảm — phù hợp bối cảnh AI Healthcare & Applied AI.",
          bullets: [
            "ONNX Runtime Web (DanDan): Suy luận cục bộ phát hiện lừa đảo và ẩn danh PII trước khi dữ liệu chạm tới Gemini API.",
            "AI Agent Stack: Prompt & Context Engineering, MCP, Agent Skills Rules, Multi-Agent Orchestration với Antigravity & Codex.",
            "AI Vision Pipeline (Merchant AI Copilot): Trích xuất trường dữ liệu biên lai và kiểm tra dấu hiệu chỉnh sửa.",
          ],
          actionLabel: "Mở chi tiết DanDan AI",
          actionType: "open-project",
          actionTarget: "dandan-ai",
        }
      : {
          id: "agent-onnx",
          badge: "AI Agent & Local ONNX",
          title: "Multi-Agent Workflows & Browser-Local ONNX",
          summary:
            "Hands-on experience pairing Prompt & Context Engineering, MCP, and Multi-Agent Orchestration with on-device ONNX inference to protect sensitive user data — aligned with AI Healthcare & Applied AI standards.",
          bullets: [
            "ONNX Runtime Web (DanDan): Client-side scam flagging and PII anonymization before calling cloud Gemini APIs.",
            "Agent Tooling: Prompt & Context Engineering, MCP, Agent Skills Rules, Multi-Agent Orchestration, Antigravity & Codex.",
            "AI Vision Verification (Merchant AI Copilot): Extracts transfer metadata and tampering indicators prior to confirmation.",
          ],
          actionLabel: "Inspect DanDan AI",
          actionType: "open-project",
          actionTarget: "dandan-ai",
        };
  }

  if (/momo|merchant|vision|receipt|biên lai|copilot/.test(q)) {
    return isVi
      ? {
          id: "merchant-detail",
          badge: "MoMo Tech Contest 2026",
          title: "Merchant AI Copilot – Xác thực bằng AI Vision",
          summary:
            "Xây dựng trợ lý bán hàng bằng Next.js, TypeScript và Supabase với AI Vision đọc biên lai chuyển khoản và tạo đơn đa phương thức.",
          bullets: [
            "Trích xuất số tiền, mã giao dịch, thời gian và cảnh báo dấu hiệu chỉnh sửa biên lai trước khi xác nhận.",
            "Nhận đầu vào từ văn bản tự nhiên, giọng nói và ảnh đơn viết tay.",
          ],
          actionLabel: "Mở chi tiết Merchant AI Copilot",
          actionType: "open-project",
          actionTarget: "merchant-ai-copilot",
        }
      : {
          id: "merchant-detail",
          badge: "MoMo Tech Contest 2026",
          title: "Merchant AI Copilot – AI Vision Verification",
          summary:
            "Built with Next.js, TypeScript, Supabase, and AI Vision to verify bank-transfer receipts and create orders from text, voice, or handwritten photos.",
          bullets: [
            "Extracts transfer amount, transaction ID, timestamp, and forgery/tampering cues before confirmation.",
            "Streamlines order creation from unstructured merchant inputs.",
          ],
          actionLabel: "Inspect Merchant AI Copilot",
          actionType: "open-project",
          actionTarget: "merchant-ai-copilot",
        };
  }

  if (/studio|duydev|docker|ubuntu|tailscale|fastify|redis|pdf/.test(q)) {
    return isVi
      ? {
          id: "studio-detail",
          badge: "Self-Hosted Infra",
          title: "DuyDev Studio – Hạ tầng Docker & Ubuntu",
          summary:
            "Hệ thống xử lý 65+ định dạng tệp, gộp/nén/mã hóa PDF và QR/media chạy trên máy chủ Ubuntu cá nhân qua Docker & Tailscale VPN.",
          bullets: [
            "Backend kết hợp Python worker, Fastify API và Redis queue cho tác vụ xử lý tệp.",
            "Triển khai thực tế tại studio.duydev.cloud với mạng riêng Tailscale VPN.",
          ],
          actionLabel: "Mở chi tiết DuyDev Studio",
          actionType: "open-project",
          actionTarget: "duydev-studio",
        }
      : {
          id: "studio-detail",
          badge: "Self-Hosted Infra",
          title: "DuyDev Studio – Docker & Ubuntu Pipeline",
          summary:
            "65+ file conversion, PDF merge/compress/encrypt, and QR/media workflows containerized with Docker on Ubuntu and routed via Tailscale VPN.",
          bullets: [
            "Python processing workers coordinated by Fastify and Redis queues.",
            "Live self-hosted deployment at studio.duydev.cloud.",
          ],
          actionLabel: "Inspect DuyDev Studio",
          actionType: "open-project",
          actionTarget: "duydev-studio",
        };
  }

  if (
    chipId === "credentials" ||
    /học vấn|gpa|uit|giải thưởng|chứng chỉ|education|cert|coursera|udemy|gemini|oop|dsa/.test(
      q
    )
  ) {
    return isVi
      ? {
          id: "credentials-summary",
          badge: "UIT • GPA 8.35/10",
          title: "Học vấn, Cuộc thi & Chứng chỉ xác thực",
          summary:
            "Sinh viên năm hai Khoa Khoa học và Kỹ thuật Thông tin – UIT (2025 – Hiện tại) với nền tảng CS vững chắc và hoạt động tích cực tại các sân chơi công nghệ.",
          bullets: [
            "GPA: 8.35/10.0 • Nổi bật: Lập trình hướng đối tượng (9.5/10); nền tảng DSA, OOP, Databases, Computer Networks, Computer Architecture.",
            "Cuộc thi & Sự kiện: MoMo Tech Contest 2026, Replit 10 Year Buildathon 2025, AI Riser Vietnam 2026, CodeTour 2026, DevFest Google Cloud 2026.",
            "Chứng chỉ: Generative AI & Responsible AI (Coursera), Gemini Certified Student (Google), Thành Thạo Docker & Làm Chủ Git/GitHub (Udemy).",
          ],
          actionLabel: "Xem mục Học vấn",
          actionType: "scroll",
          actionTarget: "credentials",
        }
      : {
          id: "credentials-summary",
          badge: "UIT • GPA 8.35/10",
          title: "Education, Competitions & Certifications",
          summary:
            "Second-year IT student at UIT – VNU-HCM (Faculty of Information Science & Engineering, 2025–Present) combining strong CS coursework with active competition experience.",
          bullets: [
            "GPA: 8.35/10.0 • Highlight: Object-Oriented Programming (9.5/10); Foundations in DSA, OOP, Databases, Networks & Architecture.",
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
    /liên hệ|ứng tuyển|email|phone|sđt|cv|github|tuyển dụng|contact|hire|hcm|quận 12/.test(
      q
    )
  ) {
    return isVi
      ? {
          id: "contact-summary",
          badge: "Sẵn sàng kết nối",
          title: "Thông tin liên hệ & Tải CV trực tiếp",
          summary:
            "Anh Duy hiện đang học tập và làm việc tại Quận 12, TP.HCM; sẵn sàng trao đổi cơ hội thực tập và phát triển sản phẩm AI ứng dụng.",
          bullets: [
            "Email: duydang.work.dev@gmail.com • Điện thoại: 0356 999 730",
            "GitHub: https://github.com/Duy-D3v • Portfolio: portfolio.duydev.cloud",
            "Bản CV định dạng PDF có thể tải trực tiếp tại nút Tải CV (PDF).",
          ],
          actionLabel: "Mở Spatial Contact Dock",
          actionType: "scroll",
          actionTarget: "contact",
        }
      : {
          id: "contact-summary",
          badge: "Open to Connect",
          title: "Direct Contact & Resume Access",
          summary:
            "Based in District 12, Ho Chi Minh City and ready to discuss Applied AI, AI Healthcare, and Agent Engineering opportunities.",
          bullets: [
            "Email: duydang.work.dev@gmail.com • Phone: 0356 999 730",
            "GitHub: https://github.com/Duy-D3v • Portfolio: portfolio.duydev.cloud",
            "PDF resume is available via the Download CV (PDF) action.",
          ],
          actionLabel: "Go to Contact Dock",
          actionType: "scroll",
          actionTarget: "contact",
        };
  }

  return isVi
    ? {
        id: "matched-fallback",
        badge: "Gợi ý phù hợp",
        title: `Tổng quan hồ sơ cho “${rawQuery.trim().slice(0, 48)}”`,
        summary:
          "Hồ sơ của Đặng Hoàng Anh Duy tập trung vào AI Systems, ONNX cục bộ bảo vệ PII, AI Vision và hạ tầng Docker/Next.js thực chiến.",
        bullets: [
          "3 dự án nổi bật: Merchant AI Copilot, DuyDev Studio và DanDan AI.",
          "Kỹ năng chính: Python, C++, SQL, JavaScript, Next.js, Docker, MCP & Multi-Agent Orchestration.",
          "UIT – ĐHQG-TP.HCM (GPA 8.35/10.0, OOP 9.5/10).",
        ],
        actionLabel: "Xem tất cả kỹ năng",
        actionType: "scroll",
        actionTarget: "skills",
      }
    : {
        id: "matched-fallback",
        badge: "Profile Match",
        title: `Profile Overview for “${rawQuery.trim().slice(0, 48)}”`,
        summary:
          "Đặng Hoàng Anh Duy focuses on practical AI Systems, browser-local ONNX privacy filters, AI Vision verification, and Docker/Next.js deployment.",
        bullets: [
          "3 flagship builds: Merchant AI Copilot, DuyDev Studio, and DanDan.",
          "Core stack: Python, C++, SQL, JavaScript, Next.js, Docker, MCP & Multi-Agent Orchestration.",
          "UIT – VNU-HCM (GPA 8.35/10.0, OOP 9.5/10).",
        ],
        actionLabel: "Jump to Skills Matrix",
        actionType: "scroll",
        actionTarget: "skills",
      };
}
