import { notFound } from "next/navigation";
import { universities } from "@/data";
import { UniversityDetailPage } from "@/app/interactive-pages";
export function generateStaticParams() { return universities.map(({ slug }) => ({ slug })); }
export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { return params.then(({slug})=>({title:universities.find(u=>u.slug===slug)?.name||"University"})); }
export default async function Page({params}:{params:Promise<{slug:string}>}) { const {slug}=await params; const university=universities.find(u=>u.slug===slug); if(!university)notFound(); return <UniversityDetailPage university={university}/>; }
