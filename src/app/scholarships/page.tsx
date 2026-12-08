import { ScholarshipsPage } from "@/app/interactive-pages";
import { getScholarships } from "@/lib/api/server";
export const metadata = { title: "Scholarships" };
export default async function Page() { return <ScholarshipsPage scholarships={await getScholarships()} />; }
