import fs from "node:fs";
import path from "node:path";
import { PortfolioExperience } from "@/components/PortfolioExperience";

export interface AvailableAssets {
  avatar: boolean;
  projects: Record<string, boolean>;
}

function publicFileExists(relativePath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", relativePath));
  } catch {
    return false;
  }
}

export default function HomePage() {
  const availableAssets: AvailableAssets = {
    avatar: publicFileExists("images/avatar.jpg"),
    projects: {
      "merchant-ai-copilot": publicFileExists("images/projects/merchant-ai.png"),
      "duydev-studio": publicFileExists("images/projects/duydev-studio.png"),
      "dandan-ai": publicFileExists("images/projects/dandan.png"),
    },
  };

  return <PortfolioExperience availableAssets={availableAssets} />;
}
