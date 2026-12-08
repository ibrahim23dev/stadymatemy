import { DestinationsPage } from "@/app/interactive-pages";
import { getDestinations } from "@/lib/api/server";
export const metadata = { title: "Study destinations" };
export default async function Page() { return <DestinationsPage destinations={await getDestinations()} />; }
