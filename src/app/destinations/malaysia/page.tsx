import { MalaysiaPage } from "@/app/interactive-pages";
import { getFaqs, getScholarships, getUniversities } from "@/lib/api/server";
export const metadata = { title: "Study in Malaysia" };
export default async function Page() {
  const [universities, scholarships, faqs] = await Promise.all([getUniversities(), getScholarships(), getFaqs()]);
  return <MalaysiaPage universities={universities} scholarships={scholarships} faqs={faqs} />;
}
