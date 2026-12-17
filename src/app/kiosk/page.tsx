import type { Metadata } from "next";
import { Kiosk } from "@/components/kiosk/kiosk";

export const metadata: Metadata = { title: "Kiosk · Munshi Box" };

export default function KioskPage() {
  return (
    <main className="flex-1">
      <Kiosk />
    </main>
  );
}
