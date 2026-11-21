import Link from "next/link";
export default function NotFound() { return <div className="not-found"><span className="eyebrow">404 · WRONG TURN?</span><h1>This page went<br/><em>exploring.</em></h1><p>Let’s get you back to a good place to start.</p><Link href="/" className="button button-primary">Back to StudyMate →</Link></div>; }
