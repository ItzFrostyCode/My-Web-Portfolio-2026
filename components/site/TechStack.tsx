import Image from "next/image";
import {
  Boxes,
  BookOpenCheck,
  ChartColumn,
  FileSpreadsheet,
  FileText,
  KeyRound,
  Layers,
  LockKeyhole,
  Map as MapIcon,
  MessageSquareText,
  Palette,
  QrCode,
  ScanFace,
  Send,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/**
 * "Built with" list: each tool gets its real logo on a small white app-icon tile.
 * Logos live in /public/media/tech (from Devicon, MIT). Tools without a well-known logo
 * (concepts, small libraries) get a simple line icon instead, so nothing is mislabeled.
 */

type Mark = { logo: string } | { icon: LucideIcon };

// First match wins, so put the more specific patterns first.
const MARKS: [RegExp, Mark][] = [
  [/^next\.?js/i, { logo: "nextjs" }],
  [/^react/i, { logo: "react" }],
  [/^typescript/i, { logo: "typescript" }],
  [/^tailwind/i, { logo: "tailwindcss" }],
  [/^vercel/i, { logo: "vercel" }],
  [/^vue/i, { logo: "vuejs" }],
  [/^vite/i, { logo: "vitejs" }],
  [/^supabase/i, { logo: "supabase" }],
  [/^postgres/i, { logo: "postgresql" }],
  [/^laravel/i, { logo: "laravel" }],
  [/^mysql/i, { logo: "mysql" }],
  [/^c#/i, { logo: "csharp" }],
  [/^\.net\s*\d|^\.net core/i, { logo: "dotnetcore" }],
  [/^ado\.net|^\.net/i, { logo: "dot-net" }],
  [/winforms|windows forms/i, { logo: "windows11" }],
  [/^java\b(?!script)|swing|^awt$/i, { logo: "java" }],
  [/^maven/i, { logo: "maven" }],
  [/^apache/i, { logo: "apache" }],
  [/^html5 qr/i, { icon: QrCode }],
  [/^html/i, { logo: "html5" }],
  [/css/i, { logo: "css3" }],
  [/^javascript/i, { logo: "javascript" }],
  [/^json/i, { logo: "json" }],
  [/^google/i, { logo: "google" }],
  [/server actions/i, { icon: Server }],
  [/^resend/i, { icon: Send }],
  [/sms/i, { icon: MessageSquareText }],
  [/face-api/i, { icon: ScanFace }],
  [/excel/i, { icon: FileSpreadsheet }],
  [/chart/i, { icon: ChartColumn }],
  [/leaflet|map/i, { icon: MapIcon }],
  [/pdf/i, { icon: FileText }],
  [/flatlaf|ui$/i, { icon: Palette }],
  [/sha-|crypto/i, { icon: LockKeyhole }],
  [/sanctum|oauth|auth/i, { icon: KeyRound }],
  [/ledger/i, { icon: BookOpenCheck }],
  [/flat-file|file/i, { icon: FileText }],
  [/mvc|architecture/i, { icon: Layers }],
  [/oop|zustand/i, { icon: Boxes }],
];

const markFor = (tool: string): Mark => MARKS.find(([re]) => re.test(tool))?.[1] ?? { icon: Wrench };

export function TechStack({ stack }: { stack: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
      {stack.map((tool) => {
        const mark = markFor(tool);
        return (
          <li key={tool} className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-white shadow-[0_6px_16px_-10px_rgba(17,21,20,0.45)] ring-1 ring-black/[0.06]">
              {"logo" in mark ? (
                <Image src={`/media/tech/${mark.logo}.svg`} alt="" width={24} height={24} className="h-6 w-6" unoptimized />
              ) : (
                <mark.icon className="h-5 w-5 text-[#3f4743]" strokeWidth={1.8} aria-hidden="true" />
              )}
            </span>
            <span className="min-w-0 text-balance text-[14px] font-medium leading-snug [overflow-wrap:anywhere]">{tool}</span>
          </li>
        );
      })}
    </ul>
  );
}
