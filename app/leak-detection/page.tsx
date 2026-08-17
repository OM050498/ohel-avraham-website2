import type { Metadata } from "next"
import { LeakLandingPage } from "@/components/leak-landing"

export const metadata: Metadata = {
  title: "איתור נזילות בגוש דן | אוהל אברהם - איתור תרמי ובגז ללא הרס",
  description:
    "נזילה בבית? איתור נזילות מדויק במצלמה תרמית ובגז, תיקון במקום וצילום קווים - שירות בכל גוש דן. התקשרו: 052-5487553",
  robots: { index: false, follow: false },
}

export default function LeakDetectionPage() {
  return <LeakLandingPage />
}
