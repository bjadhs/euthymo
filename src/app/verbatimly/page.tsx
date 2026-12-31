import type { Metadata } from "next";
import Link from "next/link";
import { DocumentLayout } from "@/components/document-layout";

export const metadata: Metadata = {
  title: { absolute: "Verbatimly · Say it, see it, say it better" },
  description: "Verbatimly turns your speech into text on iPhone and Apple Watch, and coaches you on how you speak. In private testing.",
  alternates: { canonical: "/verbatimly/" },
  openGraph: { title: "Verbatimly", description: "Say it, see it, say it better.", url: "/verbatimly/", siteName: "Verbatimly", images: [] },
  twitter: { card: "summary", title: "Verbatimly", images: [] },
};

export default function Verbatimly() {
  return <DocumentLayout eyebrow="VERBATIMLY · PRIVATE TESTING" title="Say it. See it. Say it better." intro="Verbatimly writes down what you say, then helps you say it more clearly." sections={[{ id: "about", title: "About Verbatimly" }, { id: "privacy", title: "Privacy & support" }]}>
    <section id="about"><div className="document-summary"><p>Record yourself on iPhone or Apple Watch and get your exact words, every “um” included, or a tidied version. Six coaches then look at your grammar, words, verbs and structure, and short daily drills let you practise out loud.</p></div><h2>In private testing.</h2><p>There is no public download and nothing is for sale. The app is being tested privately before it goes to Apple’s TestFlight.</p></section>
    <section id="privacy"><h2>What happens to your voice.</h2><p>Normally a recording goes to our server and on to an AI company, which turns it into text. Practice drills stay on your iPhone. The policy says exactly what is sent, who receives it and how long it is kept.</p><p><Link href="/verbatimly/privacy/">Read the Verbatimly privacy policy</Link> or <Link href="/verbatimly/support/">get help and send feedback</Link>.</p><p>These pages are on the developer’s Euthymo website. Verbatimly and Euthymo are separate apps with separate privacy policies.</p></section>
  </DocumentLayout>;
}
