export type Locale = "vi" | "en";

export type SectionThemeKey =
  | "hero"
  | "about"
  | "merchant"
  | "studio"
  | "dandan"
  | "skills"
  | "credentials"
  | "contact";

export type SkillFilterKey = "all" | "agent" | "core" | "infra" | "tools";

export interface ProjectItem {
  id: string;
  themeKey: "merchant" | "studio" | "dandan";
  index: string;
  title: string;
  subtitle: string;
  context: string;
  period: string;
  stack: string[];
  liveUrl: string;
  displayHost: string;
  previewImage: string;
  githubUrl: string;
  summary: string;
  highlights: string[];
  architectureNote: string;
}

export interface AboutFactItem {
  label: string;
  value: string;
}

export interface SkillGroup {
  id: string;
  filterKey: Exclude<SkillFilterKey, "all">;
  accentIndex: 1 | 2 | 3 | 4;
  accentHex: string;
  title: string;
  description: string;
  items: string[];
}

export interface AgentTraceStep {
  id: string;
  phase: string;
  detail: string;
  latency: string;
}

export interface CompetitionItem {
  name: string;
  year: string;
  focus: string;
  role: string;
  outcome: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  accentHex: string;
}

export interface PortfolioDictionary {
  nav: {
    brand: string;
    about: string;
    projects: string;
    skills: string;
    credentials: string;
    contact: string;
    downloadCv: string;
  };
  hero: {
    displayName: string;
    roleSubtitle: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    contactCta: string;
    statusText: string;
  };
  aboutSection: {
    indexLabel: string;
    heading: string;
    locationBadge: string;
    paragraphs: [string, string];
    facts: AboutFactItem[];
  };
  projectsSection: {
    indexLabel: string;
    countLabel: string;
    previewTabLabel: string;
    demoTabLabel: string;
    caseStudyLabel: string;
    inspectLabel: string;
    liveLabel: string;
    githubLabel: string;
    modalArchitectureTitle: string;
    modalCapabilitiesTitle: string;
    modalCloseLabel: string;
    merchantSandbox: {
      badge: string;
      authenticLabel: string;
      tamperedLabel: string;
      scanBtn: string;
      scanningBtn: string;
      bankHeader: string;
      senderLabel: string;
      noteLabel: string;
      verdictVerified: string;
      verdictForgery: string;
      idleHint: string;
    };
    studioSandbox: {
      badge: string;
      workloads: {
        id: string;
        label: string;
        latency: string;
        status: string;
        output: string;
        routeNote: string;
      }[];
      nodes: string[];
    };
    dandanSandbox: {
      badge: string;
      zeroLeakBadge: string;
      riskLabel: string;
      sanitizedLabel: string;
      samples: {
        id: string;
        chip: string;
        rawText: string;
        redactedText: string;
        riskScore: number;
        riskLevel: "high" | "safe";
        riskBadge: string;
        geminiPayload: string;
      }[];
    };
  };
  projects: ProjectItem[];
  skillsSection: {
    indexLabel: string;
    filters: { key: SkillFilterKey; label: string }[];
    usedInPrefix: string;
    inspectProjectHint: string;
    traceTitle: string;
    traceSubtitle: string;
    replayLabel: string;
    traceSteps: AgentTraceStep[];
    groups: SkillGroup[];
  };
  credentialsSection: {
    indexLabel: string;
    educationTitle: string;
    education: {
      university: string;
      faculty: string;
      major: string;
      period: string;
      gpaLabel: string;
      gpaValue: string;
      oopLabel: string;
      oopValue: string;
      foundationsLabel: string;
      foundations: { name: string; focus: string }[];
    };
    competitionsTitle: string;
    competitionsHint: string;
    competitions: CompetitionItem[];
    certificationsTitle: string;
    certifications: CertificationItem[];
  };
  contactFinale: {
    indexLabel: string;
    headlineLine1: string;
    headlineLine2Italic: string;
    subtitle: string;
    cvLabel: string;
    cvHref: string;
    copyLabel: string;
    copiedLabel: string;
    toastEmailCopied: string;
    toastPhoneCopied: string;
    emailLabel: string;
    email: string;
    phoneLabel: string;
    phone: string;
    githubLabel: string;
    githubUrl: string;
    githubHandle: string;
    locationLabel: string;
    location: string;
    studioHost: string;
    studioUrl: string;
    footerLine: string;
  };
}

export const SKILL_PROJECT_LINKS: Record<
  string,
  { projectId: string; projectName: string }
> = {
  "Next.js": { projectId: "merchant-ai-copilot", projectName: "Merchant AI Copilot" },
  "ONNX Runtime Web": { projectId: "dandan-ai", projectName: "DanDan AI" },
  Python: { projectId: "duydev-studio", projectName: "DuyDev Studio" },
  Docker: { projectId: "duydev-studio", projectName: "DuyDev Studio" },
  "Ubuntu Linux": { projectId: "duydev-studio", projectName: "DuyDev Studio" },
  "Tailscale VPN": { projectId: "duydev-studio", projectName: "DuyDev Studio" },
  Supabase: { projectId: "merchant-ai-copilot", projectName: "Merchant AI & DanDan" },
  Vercel: { projectId: "merchant-ai-copilot", projectName: "Merchant AI & DanDan" },
  "Prompt & Context Engineering": { projectId: "merchant-ai-copilot", projectName: "Merchant AI Copilot" },
  MCP: { projectId: "dandan-ai", projectName: "Agentic Workflows" },
  "Viết Agent Skills Rules": { projectId: "dandan-ai", projectName: "Agentic Workflows" },
  "Agent Skills Rules": { projectId: "dandan-ai", projectName: "Agentic Workflows" },
  "Điều phối Multi-Agent": { projectId: "dandan-ai", projectName: "DanDan AI" },
  "Multi-Agent Orchestration": { projectId: "dandan-ai", projectName: "DanDan AI" },
  SQL: { projectId: "merchant-ai-copilot", projectName: "Supabase PostgreSQL" },
  "Git / GitHub": { projectId: "duydev-studio", projectName: "DuyDev Studio" },
};

export const PORTFOLIO_DATA: Record<Locale, PortfolioDictionary> = {
  vi: {
    nav: {
      brand: "DuyDev",
      about: "Giới thiệu",
      projects: "Dự án",
      skills: "Kỹ năng",
      credentials: "Học vấn",
      contact: "Liên hệ",
      downloadCv: "Tải CV",
    },
    hero: {
      displayName: "Đặng Hoàng Anh Duy",
      roleSubtitle: "AI Systems & Full-Stack Engineer",
      intro:
        "Sinh viên năm 2 CNTT tại UIT (GPA 8.35). Mình xây dựng các sản phẩm web tích hợp AI Vision, mô hình ONNX chạy cục bộ và hệ thống Multi-Agent thực tế.",
      primaryCta: "Xem dự án",
      secondaryCta: "Tải CV",
      contactCta: "Email",
      statusText: "Đang tìm cơ hội Thực tập AI / Applied AI • TP.HCM",
    },
    aboutSection: {
      indexLabel: "01 / Giới thiệu",
      heading: "Tập trung vào sản phẩm AI dùng được thật, không phải demo trình diễn.",
      locationBadge: "UIT • Ho Chi Minh City",
      paragraphs: [
        "Là sinh viên năm 2 ngành Công nghệ Thông tin tại UIT – ĐHQG TP.HCM, mình quan tâm đến điểm giao nhau giữa kỹ thuật hệ thống và AI ứng dụng: làm sao để mô hình chạy nhanh, kiểm soát chi phí và tôn trọng quyền riêng tư của người dùng.",
        "Từ việc phát hiện biên lai chuyển khoản chỉnh sửa bằng AI Vision cho tiểu thương, chạy mô hình ONNX trực tiếp trên trình duyệt để ẩn danh dữ liệu nhạy cảm cho DanDan AI, đến tự đóng gói hơn 65 công cụ xử lý tài liệu trên máy chủ Ubuntu Linux qua Docker và Tailscale VPN.",
      ],
      facts: [
        { label: "Đại học", value: "UIT – ĐHQG TP.HCM (CNTT, 2025 – Nay)" },
        { label: "GPA", value: "8.35 / 10.0 (OOP 9.5/10)" },
        { label: "Định hướng", value: "Applied AI, AI Healthcare, Agent Workflows" },
        { label: "Hạ tầng cá nhân", value: "Ubuntu Server • Docker • Tailscale VPN" },
      ],
    },
    projectsSection: {
      indexLabel: "02 / Dự án tiêu biểu",
      countLabel: "(03)",
      previewTabLabel: "Giao diện thực tế",
      demoTabLabel: "Thử tương tác",
      caseStudyLabel: "Đọc Case Study",
      inspectLabel: "Chi tiết kiến trúc",
      liveLabel: "Trải nghiệm Live",
      githubLabel: "GitHub",
      modalArchitectureTitle: "Kiến trúc & Điểm nhấn kỹ thuật",
      modalCapabilitiesTitle: "Tính năng cốt lõi đã kiểm chứng",
      modalCloseLabel: "Đóng cửa sổ chi tiết",
      merchantSandbox: {
        badge: "AI Vision Receipt Auditor",
        authenticLabel: "Biên lai thật",
        tamperedLabel: "Biên lai nghi giả mạo",
        scanBtn: "Quét AI Vision",
        scanningBtn: "Đang quét biên lai...",
        bankHeader: "Chuyển khoản nhanh 24/7",
        senderLabel: "Nội dung CK",
        noteLabel: "Đối soát thời gian thực",
        verdictVerified: "VERIFIED — Khớp chữ ký biên lai",
        verdictForgery: "FORGERY DETECTED — Font/Metadata Mismatch",
        idleHint: "Chọn mẫu biên lai và nhấn Quét AI Vision để xem JSON trích xuất.",
      },
      studioSandbox: {
        badge: "Self-Hosted Pipeline Visualizer",
        workloads: [
          {
            id: "pdf",
            label: "PDF Compress & Encrypt",
            latency: "142ms",
            status: "Container healthy • AES-256",
            output: "merged_secured.pdf (-58%)",
            routeNote: "Fastify đẩy job nén & mã hóa PDF vào Redis queue cho Python PyMuPDF worker.",
          },
          {
            id: "convert",
            label: "65+ Format Convert",
            latency: "218ms",
            status: "Container healthy • LibreOffice + FFmpeg",
            output: "report_export.docx → .pdf",
            routeNote: "Định tuyến tự động giữa 65+ pipeline tài liệu, bảng tính và hình ảnh.",
          },
          {
            id: "qr",
            label: "QR Gen/Scan",
            latency: "38ms",
            status: "Container healthy • Edge Decode",
            output: "qr_payload_verified.png",
            routeNote: "Tạo & giải mã QR độ phân giải cao trực tiếp qua worker tách ly.",
          },
          {
            id: "media",
            label: "Media Workflow",
            latency: "310ms",
            status: "Container healthy • Tailscale Mesh",
            output: "clip_normalized.mp4",
            routeNote: "Xử lý media đa nền tảng an toàn trên máy chủ Ubuntu qua Tailscale VPN.",
          },
        ],
        nodes: [
          "Client Upload",
          "Fastify API",
          "Redis Queue",
          "Python Worker",
          "Docker / Ubuntu + Tailscale VPN",
        ],
      },
      dandanSandbox: {
        badge: "Local ONNX Privacy & Anti-Scam Shield",
        zeroLeakBadge: "0ms Cloud Leak • Running Locally",
        riskLabel: "Đánh giá rủi ro lừa đảo",
        sanitizedLabel: "Payload an toàn gửi Gemini API / Calendar",
        samples: [
          {
            id: "phishing",
            chip: "Tin nhắn giả mạo ngân hàng",
            rawText:
              "TK 19038847210 vừa bị khóa! Truy cập bit.ly/verify-vcb-otp và gửi SĐT 0356999730 để mở lại.",
            redactedText:
              "TK [BANK_ACCT_REDACTED] vừa bị khóa! Truy cập [SUSPICIOUS_URL] và gửi SĐT [PHONE_REDACTED] để mở lại.",
            riskScore: 94,
            riskLevel: "high",
            riskBadge: "94% High Risk — Scam Blocked Locally",
            geminiPayload:
              '{ "intent": "scam_warning", "pii_sent_to_cloud": 0, "action": "block_and_alert" }',
          },
          {
            id: "expense",
            chip: "Ghi chú chi tiêu có PII",
            rawText:
              "Chuyển 285.000đ tiền thuốc cho Nguyễn Minh Anh (SĐT 0912345678, STK 0041000283912) lúc 19:20.",
            redactedText:
              "Chuyển 285.000đ tiền thuốc cho [PERSON_REDACTED] (SĐT [PHONE_REDACTED], STK [BANK_ACCT_REDACTED]) lúc 19:20.",
            riskScore: 4,
            riskLevel: "safe",
            riskBadge: "Safe — PII Redacted Before Cloud",
            geminiPayload:
              '{ "category": "healthcare_expense", "amount_vnd": 285000, "pii_redacted": 3 }',
          },
          {
            id: "calendar",
            chip: "Lịch hẹn tự nhiên",
            rawText:
              "Nhắc Duy họp đồng bộ đồ án AI Healthcare lúc 09:30 thứ Sáu qua email duydang.work.dev@gmail.com.",
            redactedText:
              "Nhắc [PERSON_REDACTED] họp đồng bộ đồ án AI Healthcare lúc 09:30 thứ Sáu qua email [EMAIL_REDACTED].",
            riskScore: 2,
            riskLevel: "safe",
            riskBadge: "Safe — Ready for Google Calendar Sync",
            geminiPayload:
              '{ "event": "AI Healthcare Sync", "time": "Fri 09:30", "sync": ["Google Calendar", "Gmail"] }',
          },
        ],
      },
    },
    projects: [
      {
        id: "merchant-ai-copilot",
        themeKey: "merchant",
        index: "01",
        title: "Merchant AI Copilot – Trợ lý bán hàng",
        subtitle: "AI Vision Verification & Multimodal Commerce",
        context: "MoMo Tech Contest 2026",
        period: "11/2026",
        stack: ["Next.js", "TypeScript", "Supabase", "AI Vision"],
        liveUrl: "https://merchant-ai-copilot.vercel.app",
        displayHost: "merchant-ai-copilot.vercel.app",
        previewImage: "/images/projects/merchant-ai.png",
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
        themeKey: "studio",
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
        displayHost: "studio.duydev.cloud",
        previewImage: "/images/projects/duydev-studio.png",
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
        themeKey: "dandan",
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
        displayHost: "dandanait.vercel.app",
        previewImage: "/images/projects/dandan.png",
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
      indexLabel: "03 / Năng lực & Công nghệ",
      filters: [
        { key: "all", label: "Tất cả" },
        { key: "agent", label: "AI Agent & LLM" },
        { key: "core", label: "Core CS & Languages" },
        { key: "infra", label: "Infra & Cloud" },
        { key: "tools", label: "Tools" },
      ],
      usedInPrefix: "Ứng dụng tại:",
      inspectProjectHint: "Xem dự án →",
      traceTitle: "Multi-Agent & MCP Orchestration Loop",
      traceSubtitle: "Mô phỏng luồng Agent Skills + MCP khi giải quyết bài toán sản phẩm",
      replayLabel: "Replay Trace",
      traceSteps: [
        {
          id: "context",
          phase: "Context Load",
          detail: "Đọc spec, schema SQL & ràng buộc bảo mật PII cục bộ",
          latency: "18ms",
        },
        {
          id: "mcp",
          phase: "MCP Tool Call",
          detail: "Truy vấn đồ thị phụ thuộc & trạng thái container Docker",
          latency: "44ms",
        },
        {
          id: "rules",
          phase: "Skill Rules Check",
          detail: "Kiểm tra Agent Skills Rules, type-safety & zero-leak guard",
          latency: "29ms",
        },
        {
          id: "output",
          phase: "Verified Output",
          detail: "Xuất bản build sạch kèm kết quả kiểm thử tự động",
          latency: "11ms",
        },
      ],
      groups: [
        {
          id: "agent-engineering",
          filterKey: "agent",
          accentIndex: 1,
          accentHex: "#2dd4bf",
          title: "AI Agent Engineering",
          description:
            "Thiết kế ngữ cảnh, chuẩn hóa công cụ và điều phối nhiều agent hoàn thành chuỗi tác vụ phức tạp.",
          items: [
            "Prompt & Context Engineering",
            "ONNX Runtime Web",
            "MCP",
            "Viết Agent Skills Rules",
            "Điều phối Multi-Agent",
            "Antigravity",
            "Codex",
          ],
        },
        {
          id: "core-languages",
          filterKey: "core",
          accentIndex: 2,
          accentHex: "#fbbf24",
          title: "Ngôn ngữ nền tảng",
          description:
            "Nền tảng lập trình hướng đối tượng, cấu trúc dữ liệu, truy vấn cơ sở dữ liệu và web.",
          items: ["Python", "C++", "HTML", "SQL", "JavaScript cơ bản"],
        },
        {
          id: "deployment-infra",
          filterKey: "infra",
          accentIndex: 3,
          accentHex: "#38bdf8",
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
          filterKey: "tools",
          accentIndex: 4,
          accentHex: "#a78bfa",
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
      indexLabel: "04 / Kinh nghiệm, Học vấn & Chứng chỉ",
      educationTitle: "Học vấn",
      education: {
        university:
          "Trường Đại học Công nghệ Thông tin – ĐHQG-TP.HCM (UIT)",
        faculty: "Khoa Khoa học và Kỹ thuật Thông tin",
        major: "Ngành Công nghệ Thông tin",
        period: "2025 – Hiện tại",
        gpaLabel: "GPA tích lũy",
        gpaValue: "8.35",
        oopLabel: "Lập trình hướng đối tượng",
        oopValue: "9.5",
        foundationsLabel: "Kiến thức nền tảng",
        foundations: [
          { name: "Cấu trúc dữ liệu & Giải thuật", focus: "Tối ưu độ phức tạp & cây/đồ thị" },
          { name: "OOP", focus: "Thiết kế hướng đối tượng C++ / 9.5 điểm" },
          { name: "Cơ sở dữ liệu", focus: "Mô hình quan hệ, SQL & chuẩn hóa" },
          { name: "Mạng máy tính", focus: "TCP/IP, HTTP, VPN & kiến trúc mạng" },
          { name: "Tổ chức & Cấu trúc máy tính", focus: "Bộ nhớ, CPU pipeline & hệ thống" },
        ],
      },
      competitionsTitle: "Hoạt động & Cuộc thi",
      competitionsHint: "Chạm từng cột mốc để mở rộng chi tiết",
      competitions: [
        {
          name: "MoMo Tech Contest 2026",
          year: "2026",
          focus: "AI Vision & Fintech Merchant Copilot",
          role: "Xây dựng AI Vision kiểm tra biên lai chuyển khoản & luồng tạo đơn đa phương thức.",
          outcome: "Sản phẩm triển khai thực tế trên Vercel & Supabase.",
        },
        {
          name: "AI Riser Vietnam 2026",
          year: "2026",
          focus: "Applied AI Systems",
          role: "Tham gia thử thách xây dựng ứng dụng AI thực tiễn tối ưu trải nghiệm người dùng.",
          outcome: "Hoàn thiện tư duy triển khai AI gọn nhẹ và kiểm soát chi phí API.",
        },
        {
          name: "CodeTour 2026",
          year: "2026",
          focus: "Competitive Problem Solving",
          role: "Giải quyết bài toán thuật toán và cấu trúc dữ liệu dưới áp lực thời gian.",
          outcome: "Rèn luyện tốc độ cài đặt C++/Python sạch và kiểm thử biên.",
        },
        {
          name: "DevFest Google Cloud 2026",
          year: "2026",
          focus: "Cloud & Gemini Ecosystem",
          role: "Cập nhật kiến trúc Gemini API, cloud inference và triển khai sản phẩm AI hiện đại.",
          outcome: "Ứng dụng trực tiếp vào luồng đồng bộ & Gemini của DanDan AI.",
        },
        {
          name: "Replit 10 Year Buildathon 2025",
          year: "2025",
          focus: "Rapid AI Product Prototyping",
          role: "Thiết kế và phát triển prototype AI hoàn chỉnh trong khung thời gian hackathon.",
          outcome: "Khởi tạo tốc độ ship sản phẩm end-to-end từ ý tưởng tới bản chạy live.",
        },
      ],
      certificationsTitle: "Chứng chỉ",
      certifications: [
        {
          title: "Generative AI & Responsible AI",
          issuer: "Coursera",
          date: "2025–2026",
          accentHex: "#38bdf8",
        },
        {
          title: "Gemini Certified Student",
          issuer: "Google for Education",
          date: "12/2025",
          accentHex: "#34d399",
        },
        {
          title: "Thành Thạo Docker",
          issuer: "Udemy",
          date: "11/2026",
          accentHex: "#a78bfa",
        },
        {
          title: "Làm Chủ Git & GitHub",
          issuer: "Udemy",
          date: "10/2025",
          accentHex: "#a78bfa",
        },
      ],
    },
    contactFinale: {
      indexLabel: "05 / Liên hệ",
      headlineLine1: "Cùng tạo ra thứ gì đó",
      headlineLine2Italic: "có giá trị.",
      subtitle:
        "Tìm kiếm cơ hội Thực tập sinh / Junior ở mảng AI Systems, Applied AI và AI Healthcare — nơi chất lượng kỹ thuật và quyền riêng tư dữ liệu được đặt lên hàng đầu.",
      cvLabel: "Tải CV (PDF)",
      cvHref: "/DangHoangAnhDuy_CV.pdf",
      copyLabel: "Sao chép",
      copiedLabel: "Đã chép",
      toastEmailCopied: "Đã sao chép email: duydang.work.dev@gmail.com",
      toastPhoneCopied: "Đã sao chép số điện thoại: 0356 999 730",
      emailLabel: "Email",
      email: "duydang.work.dev@gmail.com",
      phoneLabel: "Điện thoại",
      phone: "0356 999 730",
      githubLabel: "GitHub",
      githubUrl: "https://github.com/Duy-D3v",
      githubHandle: "github.com/Duy-D3v",
      locationLabel: "Khu vực",
      location: "Quận 12, TP.HCM",
      studioHost: "studio.duydev.cloud",
      studioUrl: "https://studio.duydev.cloud",
      footerLine: "© 2026 Đặng Hoàng Anh Duy",
    },
  },
  en: {
    nav: {
      brand: "DuyDev",
      about: "About",
      projects: "Work",
      skills: "Stack",
      credentials: "Credentials",
      contact: "Contact",
      downloadCv: "Download CV",
    },
    hero: {
      displayName: "Đặng Hoàng Anh Duy",
      roleSubtitle: "AI Systems & Full-Stack Engineer",
      intro:
        "2nd-year IT student at UIT (GPA 8.35). I build applied AI web products, privacy-first browser ONNX models, and practical Multi-Agent systems.",
      primaryCta: "Selected Work",
      secondaryCta: "Download CV",
      contactCta: "Email",
      statusText: "Open to AI / Applied AI Internships • HCMC",
    },
    aboutSection: {
      indexLabel: "01 / About",
      heading: "Building practical AI software that holds up outside a demo slide.",
      locationBadge: "UIT • Ho Chi Minh City",
      paragraphs: [
        "As a second-year Information Technology student at UIT – VNU-HCM, I focus on the intersection of reliable web engineering and applied AI—making inference fast, auditable, and respectful of user privacy.",
        "My work ranges from detecting tampered transfer receipts with AI Vision for small merchants, to running ONNX models directly inside the browser to redact PII before cloud calls, and self-hosting 65+ document pipelines on Ubuntu Linux with Docker and Tailscale VPN.",
      ],
      facts: [
        { label: "University", value: "UIT – VNU-HCM (IT, 2025 – Present)" },
        { label: "GPA", value: "8.35 / 10.0 (OOP 9.5/10)" },
        { label: "Focus", value: "Applied AI, AI Healthcare, Agent Workflows" },
        { label: "Self-Hosted Infra", value: "Ubuntu Server • Docker • Tailscale VPN" },
      ],
    },
    projectsSection: {
      indexLabel: "02 / Selected Work",
      countLabel: "(03)",
      previewTabLabel: "Product Preview",
      demoTabLabel: "Interactive Demo",
      caseStudyLabel: "Read Case Study",
      inspectLabel: "Architecture Details",
      liveLabel: "Live Demo",
      githubLabel: "GitHub",
      modalArchitectureTitle: "Architecture & Engineering Notes",
      modalCapabilitiesTitle: "Verified Core Capabilities",
      modalCloseLabel: "Close details modal",
      merchantSandbox: {
        badge: "AI Vision Receipt Auditor",
        authenticLabel: "Authentic Receipt",
        tamperedLabel: "Suspected Forgery",
        scanBtn: "Scan with AI Vision",
        scanningBtn: "Scanning receipt...",
        bankHeader: "Instant 24/7 Transfer",
        senderLabel: "Transfer Note",
        noteLabel: "Real-time Reconciliation",
        verdictVerified: "VERIFIED — Receipt Signature Matched",
        verdictForgery: "FORGERY DETECTED — Font/Metadata Mismatch",
        idleHint: "Pick a receipt sample and click Scan with AI Vision to inspect extracted JSON.",
      },
      studioSandbox: {
        badge: "Self-Hosted Pipeline Visualizer",
        workloads: [
          {
            id: "pdf",
            label: "PDF Compress & Encrypt",
            latency: "142ms",
            status: "Container healthy • AES-256",
            output: "merged_secured.pdf (-58%)",
            routeNote: "Fastify dispatches PDF compression & encryption jobs via Redis to Python PyMuPDF workers.",
          },
          {
            id: "convert",
            label: "65+ Format Convert",
            latency: "218ms",
            status: "Container healthy • LibreOffice + FFmpeg",
            output: "report_export.docx → .pdf",
            routeNote: "Routes cleanly across 65+ document, spreadsheet, and image conversion pipelines.",
          },
          {
            id: "qr",
            label: "QR Gen/Scan",
            latency: "38ms",
            status: "Container healthy • Edge Decode",
            output: "qr_payload_verified.png",
            routeNote: "Generates and decodes high-contrast QR payloads inside isolated containers.",
          },
          {
            id: "media",
            label: "Media Workflow",
            latency: "310ms",
            status: "Container healthy • Tailscale Mesh",
            output: "clip_normalized.mp4",
            routeNote: "Processes multi-platform media workflows privately on Ubuntu via Tailscale VPN.",
          },
        ],
        nodes: [
          "Client Upload",
          "Fastify API",
          "Redis Queue",
          "Python Worker",
          "Docker / Ubuntu + Tailscale VPN",
        ],
      },
      dandanSandbox: {
        badge: "Local ONNX Privacy & Anti-Scam Shield",
        zeroLeakBadge: "0ms Cloud Leak • Running Locally",
        riskLabel: "Scam Risk Assessment",
        sanitizedLabel: "Sanitized Payload for Gemini API / Calendar",
        samples: [
          {
            id: "phishing",
            chip: "Phishing bank SMS",
            rawText:
              "Account 19038847210 suspended! Visit bit.ly/verify-vcb-otp and send phone 0356999730 immediately.",
            redactedText:
              "Account [BANK_ACCT_REDACTED] suspended! Visit [SUSPICIOUS_URL] and send phone [PHONE_REDACTED] immediately.",
            riskScore: 94,
            riskLevel: "high",
            riskBadge: "94% High Risk — Scam Blocked Locally",
            geminiPayload:
              '{ "intent": "scam_warning", "pii_sent_to_cloud": 0, "action": "block_and_alert" }',
          },
          {
            id: "expense",
            chip: "Expense note with PII",
            rawText:
              "Paid 285,000 VND pharmacy bill to Nguyen Minh Anh (Phone 0912345678, Acct 0041000283912) at 19:20.",
            redactedText:
              "Paid 285,000 VND pharmacy bill to [PERSON_REDACTED] (Phone [PHONE_REDACTED], Acct [BANK_ACCT_REDACTED]) at 19:20.",
            riskScore: 4,
            riskLevel: "safe",
            riskBadge: "Safe — PII Redacted Before Cloud",
            geminiPayload:
              '{ "category": "healthcare_expense", "amount_vnd": 285000, "pii_redacted": 3 }',
          },
          {
            id: "calendar",
            chip: "Natural schedule note",
            rawText:
              "Remind Duy about AI Healthcare sync at 09:30 Friday via duydang.work.dev@gmail.com.",
            redactedText:
              "Remind [PERSON_REDACTED] about AI Healthcare sync at 09:30 Friday via [EMAIL_REDACTED].",
            riskScore: 2,
            riskLevel: "safe",
            riskBadge: "Safe — Ready for Google Calendar Sync",
            geminiPayload:
              '{ "event": "AI Healthcare Sync", "time": "Fri 09:30", "sync": ["Google Calendar", "Gmail"] }',
          },
        ],
      },
    },
    projects: [
      {
        id: "merchant-ai-copilot",
        themeKey: "merchant",
        index: "01",
        title: "Merchant AI Copilot",
        subtitle: "AI Vision Verification & Multimodal Sales Assistant",
        context: "MoMo Tech Contest 2026",
        period: "11/2026",
        stack: ["Next.js", "TypeScript", "Supabase", "AI Vision"],
        liveUrl: "https://merchant-ai-copilot.vercel.app",
        displayHost: "merchant-ai-copilot.vercel.app",
        previewImage: "/images/projects/merchant-ai.png",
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
        themeKey: "studio",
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
        displayHost: "studio.duydev.cloud",
        previewImage: "/images/projects/duydev-studio.png",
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
        themeKey: "dandan",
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
        displayHost: "dandanait.vercel.app",
        previewImage: "/images/projects/dandan.png",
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
      indexLabel: "03 / Capabilities & Stack",
      filters: [
        { key: "all", label: "All" },
        { key: "agent", label: "AI Agent & LLM" },
        { key: "core", label: "Core CS & Languages" },
        { key: "infra", label: "Infra & Cloud" },
        { key: "tools", label: "Tools" },
      ],
      usedInPrefix: "Shipped in:",
      inspectProjectHint: "Inspect project →",
      traceTitle: "Multi-Agent & MCP Orchestration Loop",
      traceSubtitle: "Simulated Agent Skills + MCP verification cycle",
      replayLabel: "Replay Trace",
      traceSteps: [
        {
          id: "context",
          phase: "Context Load",
          detail: "Load product spec, SQL schema & local PII privacy rules",
          latency: "18ms",
        },
        {
          id: "mcp",
          phase: "MCP Tool Call",
          detail: "Query dependency graph & Docker container runtime status",
          latency: "44ms",
        },
        {
          id: "rules",
          phase: "Skill Rules Check",
          detail: "Validate Agent Skills Rules, type-safety & zero-leak guard",
          latency: "29ms",
        },
        {
          id: "output",
          phase: "Verified Output",
          detail: "Emit clean build artifact with automated check logs",
          latency: "11ms",
        },
      ],
      groups: [
        {
          id: "agent-engineering",
          filterKey: "agent",
          accentIndex: 1,
          accentHex: "#2dd4bf",
          title: "AI Agent Engineering",
          description:
            "Context structuring, tool protocols, and multi-agent coordination across complex workflows.",
          items: [
            "Prompt & Context Engineering",
            "ONNX Runtime Web",
            "MCP",
            "Agent Skills Rules",
            "Multi-Agent Orchestration",
            "Antigravity",
            "Codex",
          ],
        },
        {
          id: "core-languages",
          filterKey: "core",
          accentIndex: 2,
          accentHex: "#fbbf24",
          title: "Core Languages",
          description:
            "Object-oriented systems, data structures, relational databases, and web foundations.",
          items: ["Python", "C++", "HTML", "SQL", "JavaScript fundamentals"],
        },
        {
          id: "deployment-infra",
          filterKey: "infra",
          accentIndex: 3,
          accentHex: "#38bdf8",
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
          filterKey: "tools",
          accentIndex: 4,
          accentHex: "#a78bfa",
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
      indexLabel: "04 / Experience, Education & Certifications",
      educationTitle: "Education",
      education: {
        university:
          "University of Information Technology – VNU-HCM (UIT)",
        faculty: "Faculty of Information Science and Engineering",
        major: "Information Technology",
        period: "2025 – Present",
        gpaLabel: "Cumulative GPA",
        gpaValue: "8.35",
        oopLabel: "Object-Oriented Programming",
        oopValue: "9.5",
        foundationsLabel: "Core CS Foundations",
        foundations: [
          { name: "Data Structures & Algorithms", focus: "Complexity analysis, trees & graphs" },
          { name: "OOP", focus: "C++ object-oriented design / 9.5 score" },
          { name: "Databases", focus: "Relational modeling, SQL & normalization" },
          { name: "Computer Networks", focus: "TCP/IP, HTTP, VPN & network protocols" },
          { name: "Computer Organization & Architecture", focus: "Memory hierarchy & CPU pipelines" },
        ],
      },
      competitionsTitle: "Activities & Competitions",
      competitionsHint: "Click any milestone to expand",
      competitions: [
        {
          name: "MoMo Tech Contest 2026",
          year: "2026",
          focus: "AI Vision & Fintech Merchant Copilot",
          role: "Built AI Vision bank-transfer receipt verification & multimodal order intake.",
          outcome: "Shipped live on Vercel & Supabase.",
        },
        {
          name: "AI Riser Vietnam 2026",
          year: "2026",
          focus: "Applied AI Systems",
          role: "Built practical user-facing AI workflows balancing latency and reliability.",
          outcome: "Sharpened cost-aware model routing & UX craft.",
        },
        {
          name: "CodeTour 2026",
          year: "2026",
          focus: "Competitive Problem Solving",
          role: "Solved algorithmic & data-structure challenges under contest constraints.",
          outcome: "Strengthened C++/Python implementation speed and edge-case rigor.",
        },
        {
          name: "DevFest Google Cloud 2026",
          year: "2026",
          focus: "Cloud & Gemini Ecosystem",
          role: "Explored modern Gemini API orchestration and cloud deployment patterns.",
          outcome: "Applied directly to DanDan's sync & Gemini integration.",
        },
        {
          name: "Replit 10 Year Buildathon 2025",
          year: "2025",
          focus: "Rapid AI Product Prototyping",
          role: "Designed and shipped an end-to-end AI web prototype within hackathon window.",
          outcome: "Established rapid idea-to-production delivery cadence.",
        },
      ],
      certificationsTitle: "Certifications",
      certifications: [
        {
          title: "Generative AI & Responsible AI",
          issuer: "Coursera",
          date: "2025–2026",
          accentHex: "#38bdf8",
        },
        {
          title: "Gemini Certified Student",
          issuer: "Google for Education",
          date: "12/2025",
          accentHex: "#34d399",
        },
        {
          title: "Docker Mastery (Thành Thạo Docker)",
          issuer: "Udemy",
          date: "11/2026",
          accentHex: "#a78bfa",
        },
        {
          title: "Git & GitHub Mastery (Làm Chủ Git & GitHub)",
          issuer: "Udemy",
          date: "10/2025",
          accentHex: "#a78bfa",
        },
      ],
    },
    contactFinale: {
      indexLabel: "05 / Contact",
      headlineLine1: "Let's build something",
      headlineLine2Italic: "meaningful.",
      subtitle:
        "Open to AI Systems, Applied AI, and AI Healthcare Engineering internships — focused on reliable execution and privacy-first design.",
      cvLabel: "Download CV (PDF)",
      cvHref: "/DangHoangAnhDuy_CV.pdf",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      toastEmailCopied: "Email copied: duydang.work.dev@gmail.com",
      toastPhoneCopied: "Phone copied: 0356 999 730",
      emailLabel: "Email",
      email: "duydang.work.dev@gmail.com",
      phoneLabel: "Phone",
      phone: "0356 999 730",
      githubLabel: "GitHub",
      githubUrl: "https://github.com/Duy-D3v",
      githubHandle: "github.com/Duy-D3v",
      locationLabel: "Location",
      location: "District 12, HCMC",
      studioHost: "studio.duydev.cloud",
      studioUrl: "https://studio.duydev.cloud",
      footerLine: "© 2026 Đặng Hoàng Anh Duy",
    },
  },
};
