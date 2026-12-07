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

export interface PortfolioDictionary {
  nav: {
    brand: string;
    projects: string;
    skills: string;
    credentials: string;
    contact: string;
    downloadCv: string;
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
      brand: "DuyDev",
      projects: "Dự án",
      skills: "Kỹ năng",
      credentials: "Học vấn",
      contact: "Liên hệ",
      downloadCv: "Tải CV",
    },
    hero: {
      eyebrow: "AI SYSTEMS & AGENT ENGINEER • UIT GPA 8.35/10",
      headlineLine1: "Xây dựng AI thực chiến.",
      headlineLine2Italic: "Tinh gọn & có chiều sâu.",
      intro:
        "Mình là Đặng Hoàng Anh Duy — sinh viên năm hai ngành Công nghệ Thông tin tại UIT – ĐHQG-TP.HCM. Mình phát triển sản phẩm web AI thực tiễn, AI chạy cục bộ ưu tiên quyền riêng tư (ONNX), xác thực AI Vision và hệ thống điều phối Multi-Agent hướng tới các đội ngũ AI Healthcare & Applied AI.",
      primaryCta: "Khám phá dự án",
      secondaryCta: "Liên hệ trực tiếp",
      credentialStrip:
        "MoMo Tech Contest 2026 • AI Riser Vietnam • Google Gemini Certified",
    },
    projectsSection: {
      eyebrow: "FLAGSHIP PROJECTS • 01 — 03",
      titleLine1: "Ba sản phẩm AI & hệ thống",
      titleLine2Italic: "đã triển khai thực tế.",
      subtitle:
        "Cuộn qua từng chương để quan sát khối Liquid Neural Core dịch chuyển và biến đổi theo kiến trúc từng sản phẩm.",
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
      },
    ],
    skillsSection: {
      eyebrow: "ENGINEERING STACK",
      titleLine1: "Năng lực kỹ thuật",
      titleLine2Italic: "& hệ sinh thái vận hành.",
      subtitle:
        "Di chuột qua từng trụ cột kỹ thuật để cảm nhận sắc độ ánh sáng tinh tế trên nền không gian 3D.",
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
      eyebrow: "ACADEMIC & CREDENTIALS",
      titleLine1: "Nền tảng học thuật,",
      titleLine2Italic: "cuộc thi & chứng chỉ.",
      subtitle:
        "Tích lũy tư duy hệ thống tại UIT song song với trải nghiệm thi đấu công nghệ và chứng chỉ thực tế.",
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
      cvLabel: "Tải CV",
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
      footerLine: "© 2026 Đặng Hoàng Anh Duy",
    },
  },
  en: {
    nav: {
      brand: "DuyDev",
      projects: "Projects",
      skills: "Skills",
      credentials: "Credentials",
      contact: "Contact",
      downloadCv: "Download CV",
    },
    hero: {
      eyebrow: "AI SYSTEMS & AGENT ENGINEER • UIT GPA 8.35/10",
      headlineLine1: "Applied AI systems.",
      headlineLine2Italic: "Built with depth.",
      intro:
        "I'm Đặng Hoàng Anh Duy — a second-year IT student at UIT – VNU-HCM building practical AI web products, privacy-first on-device AI (ONNX), AI Vision verification, and Multi-Agent workflows tailored for AI Healthcare & Applied AI teams.",
      primaryCta: "Explore Projects",
      secondaryCta: "Get in Touch",
      credentialStrip:
        "MoMo Tech Contest 2026 • AI Riser Vietnam • Google Gemini Certified",
    },
    projectsSection: {
      eyebrow: "FLAGSHIP PROJECTS • 01 — 03",
      titleLine1: "Three shipped AI &",
      titleLine2Italic: "systems products.",
      subtitle:
        "Scroll through each chapter as the Liquid Neural Core shifts smoothly alongside the product's architecture.",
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
      },
    ],
    skillsSection: {
      eyebrow: "ENGINEERING STACK",
      titleLine1: "Technical capabilities",
      titleLine2Italic: "& deployment stack.",
      subtitle:
        "Hover or focus any pillar to gently shift the ambient 3D light accents.",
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
      eyebrow: "ACADEMIC & CREDENTIALS",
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
      cvLabel: "Download CV",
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
      footerLine: "© 2026 Đặng Hoàng Anh Duy",
    },
  },
};
