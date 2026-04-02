import type { Metadata } from "next";
import WaitlistPage from "./WaitlistPage";

export const metadata: Metadata = {
  title: "Heritage Korean — Waitlist",
  description:
    "A Korean literacy app built for children raised between two languages. Join the waitlist.",
  openGraph: {
    title: "Heritage Korean — Waitlist",
    description:
      "A Korean literacy app built for children raised between two languages.",
    type: "website",
  },
};

export default function HeritagePage() {
  return <WaitlistPage />;
}
