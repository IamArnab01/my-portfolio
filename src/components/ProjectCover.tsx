import {
  Network,
  PhoneCall,
  Headset,
  MessagesSquare,
  AudioWaveform,
  Eye,
  Video,
  ScanFace,
  Landmark,
  MapPinned,
  Bot,
  HeartPulse,
  Workflow,
  ShoppingCart,
  CreditCard,
  Rocket,
  Store,
  Globe,
  Smartphone,
  LayoutDashboard,
  type LucideIcon,
} from "lucide-react";
import type { Project } from "@/lib/content";
import { cn } from "cn";

// Abstract cover art, not real product screenshots — AionOS product UIs are
// proprietary, so each project gets a distinct on-brand gradient + icon instead.
const ICONS: Record<Project["icon"], LucideIcon> = {
  network: Network,
  "phone-call": PhoneCall,
  headset: Headset,
  "messages-square": MessagesSquare,
  "audio-waveform": AudioWaveform,
  eye: Eye,
  video: Video,
  "scan-face": ScanFace,
  landmark: Landmark,
  "map-pinned": MapPinned,
  bot: Bot,
  "heart-pulse": HeartPulse,
  workflow: Workflow,
  "shopping-cart": ShoppingCart,
  "credit-card": CreditCard,
  rocket: Rocket,
  store: Store,
  globe: Globe,
  smartphone: Smartphone,
  "layout-dashboard": LayoutDashboard,
};

const GRADIENTS: Record<Project["accent"], string> = {
  teal: "linear-gradient(145deg, rgba(139,92,246,.32), rgba(139,92,246,.02))",
  indigo: "linear-gradient(145deg, rgba(99,102,241,.38), rgba(99,102,241,.02))",
  violet: "linear-gradient(145deg, rgba(167,85,221,.34), rgba(167,85,221,.02))",
  amber: "linear-gradient(145deg, rgba(217,155,45,.34), rgba(217,155,45,.02))",
  rose: "linear-gradient(145deg, rgba(224,74,122,.34), rgba(224,74,122,.02))",
  sky: "linear-gradient(145deg, rgba(56,169,224,.34), rgba(56,169,224,.02))",
};

const ICON_COLOR: Record<Project["accent"], string> = {
  teal: "#5eead4",
  indigo: "#8b9bf0",
  violet: "#c89bf0",
  amber: "#f0c675",
  rose: "#f296b4",
  sky: "#7dd3fc",
};

export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  const Icon = ICONS[project.icon];
  return (
    <div
      className={cn(
        "relative flex h-32 items-center justify-center overflow-hidden rounded-xl border border-white/8",
        className,
      )}
      style={{ background: GRADIENTS[project.accent] }}
      aria-hidden
    >
      <Icon size={44} strokeWidth={1.25} color={ICON_COLOR[project.accent]} />
    </div>
  );
}
