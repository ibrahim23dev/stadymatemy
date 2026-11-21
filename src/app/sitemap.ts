import type { MetadataRoute } from "next";
import { universities } from "@/data";
export default function sitemap(): MetadataRoute.Sitemap { const base="https://studymate.example"; const routes=["","/destinations","/destinations/malaysia","/universities","/programs","/about","/services","/contact","/faq"]; return [...routes.map(path=>({url:`${base}${path}`,lastModified:new Date()})),...universities.map(u=>({url:`${base}/universities/${u.slug}`,lastModified:new Date()}))]; }
