export type Destination = { country: string; flag: string; slug: string; intro: string; cities: string[]; tuition: string; levels: string[] };
export type University = { slug: string; name: string; city: string; type: string; description: string; programs: string[]; tuition: string; image: string; initials: string; color: string; rank: string };
export type Program = { name: string; university: string; level: string; area: string; mode: string; duration: string; tuition: number };
export type Scholarship = { name: string; university: string; award: string; deadline: string; category: string };
export type Application = { university: string; program: string; status: "Draft" | "Submitted" | "Under Review" | "Offer Received" | "Rejected"; updated: string };
export type Student = { name: string; email: string; phone: string; nationality: string; destination: string; degree: string; interests: string[] };
