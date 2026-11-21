import { notFound } from "next/navigation";
import { DashboardPage } from "@/app/interactive-pages";
const supported = ["profile","applications","saved-universities","programs","scholarships","consultations","notifications","settings"];
export function generateStaticParams() { return supported.map(section => ({ section })); }
export default async function Page({params}:{params:Promise<{section:string}>}) { const {section}=await params; if(!supported.includes(section)) notFound(); return <DashboardPage section={section}/>; }
