import { UniversitiesPage } from "@/app/interactive-pages";
import { getUniversities } from "@/lib/api/server";
export const metadata = { title: "Explore universities" };
export default async function Page() { return <UniversitiesPage universities={await getUniversities()} />; }
