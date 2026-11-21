"use client";
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <div className="not-found"><span className="eyebrow">A LITTLE DETOUR</span><h1>That didn’t go<br/><em>to plan.</em></h1><p>Please try again — we’ll get you back on your way.</p><button className="button button-primary" onClick={reset}>Try again →</button></div>; }
