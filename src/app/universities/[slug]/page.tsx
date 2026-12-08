import { notFound } from "next/navigation";
import { UniversityDetailPage } from "@/app/interactive-pages";
import { getUniversities, getUniversity } from "@/lib/api/server";
export async function generateStaticParams() { return (await getUniversities()).map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: (await getUniversity(slug))?.name ?? "University" };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const university = await getUniversity(slug);
  if (!university) notFound();
  return <UniversityDetailPage university={university} />;
}
