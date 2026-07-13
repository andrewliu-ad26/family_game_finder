import type { Metadata } from "next";
import { getLocale } from "@/lib/server-locale";
import { ui } from "@/lib/i18n";
export const metadata: Metadata = { title: "About" };
export default async function AboutPage() { const copy = ui[await getLocale()]; return <main className="page-main"><section className="page-banner"><div className="shell narrow"><p className="eyebrow">{copy.aboutEyebrow}</p><h1>{copy.aboutTitle}</h1><p>{copy.aboutIntro}</p></div></section><article className="prose shell narrow"><h2>{copy.aboutHow}</h2><p>{copy.aboutHowText}</p><h2>{copy.aboutCurated}</h2><p>{copy.aboutCuratedText}</p><h2>{copy.aboutPrivate}</h2><p>{copy.aboutPrivateText}</p><h2>{copy.aboutSafety}</h2><p>{copy.aboutSafetyText}</p></article></main>; }
