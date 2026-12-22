import {
  Brush, Code2, Component, Database, Eye, FileCode, FileSpreadsheet, FileText, Gauge, Globe, GraduationCap,
  Handshake, KeyRound, Layers, LayoutDashboard, MonitorSmartphone, MousePointerClick, Palette, PenLine, QrCode,
  Rocket, Route, Search, Server, ShieldCheck, Smartphone, SwatchBook, Type, Users, Workflow,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/content/service-pages";

const ICONS = {
  Brush, Code2, Component, Database, Eye, FileCode, FileSpreadsheet, FileText, Gauge, Globe, GraduationCap,
  Handshake, KeyRound, Layers, LayoutDashboard, MonitorSmartphone, MousePointerClick, Palette, PenLine, QrCode,
  Rocket, Route, Search, Server, ShieldCheck, Smartphone, SwatchBook, Type, Users, Workflow,
};

/** Renders a lucide icon by the name used in content/service-pages.ts. */
export function ServiceIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const Icon = ICONS[name];
  return <Icon {...props} />;
}
