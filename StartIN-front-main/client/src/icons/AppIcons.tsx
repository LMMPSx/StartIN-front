import React from "react";
import {
  Accessibility,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Bell,
  Bookmark,
  Bot,
  Briefcase,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Compass,
  Contrast,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FilePlus2,
  FileText,
  Filter,
  Handshake,
  Heart,
  Home as HomeIcon,
  Lightbulb,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Menu,
  Moon,
  MoreHorizontal,
  Paperclip,
  Pencil,
  Phone,
  Plus,
  RotateCcw,
  Search,
  Send,
  Settings as SettingsIcon,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Star,
  Sun,
  Target,
  Trash2,
  TrendingUp,
  Upload,
  UserRound,
  Users,
  X,
  Zap,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number | string;
}

// =========================================================================
// ÍCONE OFICIAL DO FOGUETE STARTIN (EXTRAÍDO DA IMAGEM OFICIAL DA MARCA)
// =========================================================================
export const Rocket = React.forwardRef<any, { size?: number | string; className?: string; style?: React.CSSProperties; fill?: string }>(
  ({ size = 20, className = "", style }, ref) => {
    const s = typeof size === "number" ? `${size}px` : size;
    return (
      <span
        ref={ref}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: s,
          height: s,
          flexShrink: 0,
          verticalAlign: "middle",
          ...style,
        }}
        className={className}
      >
        <img
          src="/icons/rocket-icon.png"
          alt="StartIn Rocket"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </span>
    );
  }
);
Rocket.displayName = "Rocket";

export const Startup = Rocket;
export const StartupRocket = Rocket;

// =========================================================================
// ÍCONES PADRÃO RESTAURADOS (LUCIDE ORIGINAL COM STROKE LIMPO)
// =========================================================================
export {
  Accessibility,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  Bell,
  Bookmark,
  Bot,
  Briefcase,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Compass,
  Contrast,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FilePlus2,
  FileText,
  Filter,
  Handshake,
  Heart,
  HomeIcon,
  Lightbulb,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Menu,
  Moon,
  MoreHorizontal,
  Paperclip,
  Pencil,
  Phone,
  Plus,
  RotateCcw,
  Search,
  Send,
  SettingsIcon,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Star,
  Sun,
  Target,
  Trash2,
  TrendingUp,
  Upload,
  UserRound,
  Users,
  X,
  Zap,
  ZoomIn,
  ZoomOut,
};

// Aliases de compatibilidade para toda a plataforma
export const Alerta = Bell;
export const Conexoes = ArrowUpDown;
export const BriefcaseBusiness = Compass;
export const MessageCircle = CircleHelp;
export const AddIcon = Plus;
