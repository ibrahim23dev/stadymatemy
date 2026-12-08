import { FaqPage } from "@/app/interactive-pages";
import { getFaqs } from "@/lib/api/server";
export const metadata = { title: "Frequently asked questions" };
export default async function Page() { return <FaqPage faqs={await getFaqs()} />; }
