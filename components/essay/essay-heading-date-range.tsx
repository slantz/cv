import type {EssaySection} from "@/types/core";

interface Props {
  dates: EssaySection['dates'];
}

export function EssayHeadingDateRange({dates}: Props) {
  if (!dates) {
    return null;
  }

  return <span className="text-sm text-gray-400 font-medium shrink-0">{dates.startDate}{dates.endDate ? ` – ${dates.endDate}` : ` – Present`}</span>;
}
