import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Mic, RefreshCw, ShieldCheck } from "lucide-react";
import { DocumentLayout } from "@/components/document-layout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Verbatimly help & support" },
  description: "Help with recording, coaching, iCloud sync and privacy in Verbatimly, and how to send feedback.",
  alternates: { canonical: "/verbatimly/support/" },
  openGraph: { title: "Verbatimly help & support", description: "Help with recording, coaching, sync and privacy.", url: "/verbatimly/support/", siteName: "Verbatimly", images: [] },
  twitter: { card: "summary", title: "Verbatimly help & support", images: [] },
};

export default function VerbatimlySupport() {
  return <DocumentLayout eyebrow="VERBATIMLY · HELP & SUPPORT" title="Help when you need it." intro="Short answers for the Verbatimly test version on iPhone and Apple Watch." sections={[{ id: "help", title: "Common questions" }, { id: "contact", title: "Get in touch" }]}>
    <p><Link href="/verbatimly/privacy/">Verbatimly privacy policy</Link> · Hosted on the developer’s Euthymo website.</p>
    <section id="help"><div className="support-grid">
      <article className="support-card"><Mic aria-hidden="true" size={25} /><h2>Nothing is recorded.</h2><p>Open your iPhone’s Settings, choose Verbatimly and turn on Microphone. If a recording could not be turned into text, it waits on the Voice screen. Press Transcribe to try again.</p></article>
      <article className="support-card"><MessageCircle aria-hidden="true" size={25} /><h2>A coach does not answer.</h2><p>Coaching needs the Verbatimly server. Open Settings in the app and look at Server. During private testing, your iPhone must be on the same Wi-Fi as the test server.</p></article>
      <article className="support-card"><RefreshCw aria-hidden="true" size={25} /><h2>Takes are missing on another device.</h2><p>Use the same iCloud account on both devices, and turn on Settings → iCloud → Sync history on each. Text and reports sync. Recordings and practice results stay where you made them.</p></article>
      <article className="support-card"><ShieldCheck aria-hidden="true" size={25} /><h2>Keep my voice on my iPhone.</h2><p>Choose Settings → Speech to text → Apple. It works in English. Coaching still sends the words of a take when you ask for a report, and of every recording while Auto Coach is on, as it is from the start. You can turn it off under Settings → Auto Coach.</p><Link href="/verbatimly/privacy/">Read the full privacy policy</Link></article>
    </div></section>
    <section id="contact"><h2>Tell us what happened.</h2><p>Email <a href={`mailto:${site.supportEmail}?subject=Verbatimly%20support`}>{site.supportEmail}</a>, or send feedback from Apple’s TestFlight app. Say which iPhone and version you use, what you did, and what you expected.</p><p>Please leave private recordings and transcripts out of your message. To have the copy on our server deleted before its 30 days are over, email the same address with the day and time you made the take.</p><p>Verbatimly is developed by {site.developerName}. <Link href="/support/">Euthymo support</Link> is separate.</p></section>
  </DocumentLayout>;
}
