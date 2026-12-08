"use client";
import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { currentUser, isApiConfigured } from "@/lib/api/client";
type AppContextValue = { student: string | null; setStudent: (name: string | null) => void; saved: string[]; toggleSaved: (slug: string) => void; notice: string; notify: (message: string) => void; authOpen: boolean; setAuthOpen: (open: boolean) => void };
const AppContext = createContext<AppContextValue | null>(null);
export function AppProvider({ children }: { children: ReactNode }) {
 const [student, setStudentState] = useState<string | null>(null), [saved, setSaved] = useState<string[]>([]), [notice, setNotice] = useState(""), [authOpen, setAuthOpen] = useState(false);
 useEffect(() => { setSaved(JSON.parse(localStorage.getItem("studymate-saved") || "[]") as string[]); if (isApiConfigured()) currentUser().then(user => setStudentState(user.name)).catch(() => setStudentState(null)); }, []);
 const setStudent = (name: string | null) => setStudentState(name);
 const toggleSaved = (slug: string) => setSaved((current) => { const next = current.includes(slug) ? current.filter((x) => x !== slug) : [...current, slug]; localStorage.setItem("studymate-saved", JSON.stringify(next)); return next; });
 const notify = (message: string) => { setNotice(message); window.setTimeout(() => setNotice(""), 2800); };
 return <AppContext.Provider value={{ student, setStudent, saved, toggleSaved, notice, notify, authOpen, setAuthOpen }}>{children}{notice && <div className="toast" role="status">✓ &nbsp;{notice}</div>}{authOpen && <AuthModal />}</AppContext.Provider>;
}
export function useApp() { const ctx = useContext(AppContext); if (!ctx) throw new Error("useApp must be used inside AppProvider"); return ctx; }
function AuthModal() { const { setAuthOpen } = useApp(); return <div className="modal-backdrop" onClick={() => setAuthOpen(false)}><section className="auth-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setAuthOpen(false)} aria-label="Close">×</button><div className="modal-icon">✦</div><span className="eyebrow">YOUR NEXT CHAPTER</span><h2>Unlock your study journey</h2><p>Create your free StudyMate account to explore detailed university information and personalised study opportunities.</p><a className="button button-primary full" href="/register">Create free account <span>→</span></a><a className="button button-quiet full" href="/login">I already have an account</a><small>Free to join · No commitment</small></section></div>; }
