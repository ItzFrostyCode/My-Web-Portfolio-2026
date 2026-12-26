import { Medal, Trophy } from "lucide-react";

/** Badge colors and icon for each competition placing (Achievements page + home preview). */
export const RANK_STYLE = {
  Champion: { Icon: Trophy, badge: "bg-[#fef3c7] text-[#92400e]", ring: "bg-[#fde68a]" },
  "1st Runner Up": { Icon: Medal, badge: "bg-[#e5e7eb] text-[#374151]", ring: "bg-[#d1d5db]" },
  "2nd Runner Up": { Icon: Medal, badge: "bg-[#fde2cf] text-[#9a3412]", ring: "bg-[#fdba74]" },
} as const;
