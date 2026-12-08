import { ProgramsPage } from "@/app/interactive-pages";
import { getPrograms } from "@/lib/api/server";
export const metadata = { title: "Find a study program" };
export default async function Page() { return <ProgramsPage programs={await getPrograms()} />; }
