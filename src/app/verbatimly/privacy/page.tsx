import type { Metadata } from "next";
import Link from "next/link";
import { DocumentLayout } from "@/components/document-layout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Verbatimly privacy policy" },
  description: "What Verbatimly does with your voice and your words: what is sent, who receives it, how long it is kept, and how to delete it.",
  alternates: { canonical: "/verbatimly/privacy/" },
  openGraph: { title: "Verbatimly privacy policy", description: "What happens to your voice and your words, in plain language.", url: "/verbatimly/privacy/", siteName: "Verbatimly", images: [] },
  twitter: { card: "summary", title: "Verbatimly privacy policy", images: [] },
};

const sections = [
  { id: "overview", title: "The short version" },
  { id: "sent", title: "What leaves your device" },
  { id: "ai", title: "The AI companies" },
  { id: "server", title: "What our server keeps" },
  { id: "device", title: "Your device & iCloud" },
  { id: "permissions", title: "Permissions" },
  { id: "delete", title: "Deleting & exporting" },
  { id: "people", title: "Other people & children" },
  { id: "beta", title: "Testing & purchases" },
  { id: "website", title: "This website & support" },
  { id: "contact", title: "Changes & contact" },
];

export default function VerbatimlyPrivacy() {
  return <DocumentLayout eyebrow="VERBATIMLY · PRIVACY" title="Your voice, your words." intro="What Verbatimly sends, who receives it, how long it is kept, and how to delete it." sections={sections}>
    <p className="document-date">Effective date: 1 January 2027</p>
    <p><Link href="/verbatimly/support/">Verbatimly help & support</Link> · Hosted on the developer’s Euthymo website.</p>
    <section id="overview"><div className="document-summary"><p><strong>The short version:</strong> Verbatimly turns your speech into text and coaches you on how you speak. To do that, your recording normally goes to our server and on to an AI company. Our server deletes the recording once it has been processed, and keeps the text and reports for up to 30 days. The people who run Verbatimly can read them to check the coaches. Practice drills stay on your iPhone. There are no ads and no tracking, and we do not sell your information.</p></div><p>Verbatimly is developed by {site.developerName} (“we”). This policy covers the Verbatimly app for iPhone and Apple Watch while it is in private testing. We will update it before anyone outside our own team tests the app, and again before a public release. The <Link href="/privacy/">Euthymo privacy policy</Link> covers a different app.</p></section>
    <section id="sent"><h2>1. What leaves your device</h2><ul>
      <li><strong>Your recording.</strong> With “Server” chosen under Settings → Speech to text, which is the standard choice, the recording goes to our server. The server passes the sound to an AI model that writes down the words.</li>
      <li><strong>Your words, for tidying.</strong> If you choose polished text, the words go through the same route to be cleaned up. “Clean up on this iPhone” does this on your device instead.</li>
      <li><strong>Your words, for coaching.</strong> When you ask a coach for a report, the words of that take are sent. Auto Coach is on from the start and does this for every recording you make on your iPhone, without asking each time: one AI model reads your exact words and the polished text to choose a coach, and another writes the report from your exact words. You can turn it off under Settings → Auto Coach. Coach Verdict also looks at notes from your earlier Coach Verdict reports, so it can tell you what has improved.</li>
    </ul><p><strong>To keep your voice on your iPhone,</strong> choose “Apple” under Speech to text. It works in English. To keep your words on the iPhone too, also turn off Auto Coach. They are then sent only if you ask a coach for a report or add your own OpenRouter key for AI polish.</p><p><strong>Practice never sends your voice or your results.</strong> Drill recordings are turned into text on your iPhone and deleted when you save or leave the drill. The app downloads the list of drills from our server, without saying what you practise.</p><p>Test versions also let you type in your own OpenRouter key. Your recording or words then go straight to OpenRouter under your own account, without passing through our server. Coaching, with Auto Coach too, still sends the words to our server.</p></section>
    <section id="ai"><h2>2. The AI companies</h2><p>Our server sends recordings and words to <a href="https://openrouter.ai/privacy">OpenRouter</a>, which passes them to the company that runs the chosen AI model. The models we use now are made by Google, OpenAI, Anthropic, Alibaba (Qwen), DeepSeek, Tencent and TypeSafe. We may change models. If we start using another kind of service, we will update this page.</p><p>We do not add your name, email address or an account number to these requests. Whatever you say in a recording is part of it, though, including names and private details.</p><p>These companies handle requests under their own policies, which can include keeping them for a time. This can happen in countries other than yours. We cannot delete what they have already received. Please do not record passwords, card numbers, or medical or other details that you would not want to send.</p></section>
    <section id="server"><h2>3. What our server keeps</h2><ul>
      <li><strong>Recordings:</strong> only while they are being processed. The server then deletes them, also when something goes wrong.</li>
      <li><strong>Words and reports:</strong> the text of a take, its polished version and its coach reports are kept for up to 30 days.</li>
      <li><strong>Usage records:</strong> the date, the AI model, how much was processed and what it cost. They do not contain your words, and we keep them longer for our accounts and to limit misuse.</li>
      <li><strong>Your internet address:</strong> used briefly to stop too many requests at once. It is not saved with your words.</li>
    </ul><p><strong>People can read some of this.</strong> To check the coaches, the people who run Verbatimly can open the text and reports on the server and mark parts as good or wrong. A marked part and our note about it can quote your words, and we can keep them after the 30 days. We may also send marked reports to an AI model to help us improve the coaches’ instructions.</p><p>In private testing, the server is a computer run by the developer. Before outside testers join, this page will name the company that hosts it.</p></section>
    <section id="device"><h2>4. Your device & iCloud</h2><p>Your recordings, text, reports, practice results and settings are stored in the app on your device. Your own device backups can include them. Practice recordings are left out of backups.</p><p>If you are signed in to iCloud, your text and reports also sync to your other devices through your private iCloud database. Recordings and practice results do not sync. Sync is on from the start. We cannot read what is in your iCloud. Apple provides it under its <a href="https://www.apple.com/legal/privacy/">privacy policy</a>.</p><p>You can switch this off under Settings → iCloud → Sync history. That stops syncing but does not remove what is already in iCloud.</p><p>A recording made on Apple Watch moves to your iPhone and is then handled like any other recording.</p></section>
    <section id="permissions"><h2>5. Permissions</h2><ul>
      <li><strong>Microphone:</strong> to record when you start a take or a drill. Recording can continue with the screen locked until you stop it.</li>
      <li><strong>Speech recognition:</strong> to turn speech into text on your iPhone, for practice and for the “Apple” choice.</li>
      <li><strong>Local network:</strong> to reach the test server on the same Wi-Fi during private testing.</li>
    </ul><p>You can change these in your iPhone’s Settings. When a take is finished, the app copies the text so you can paste it. That automatic copy stays on the iPhone and is cleared after two minutes.</p></section>
    <section id="delete"><h2>6. Deleting & exporting</h2><p>Deleting a take removes its recording, text and reports from your device. With sync on, it also removes it from your iCloud and your other devices. It does not remove the copy on our server, which is kept for up to 30 days. If you want that copy deleted sooner, email us.</p><p>Deleting the app removes what it stored on that device. It does not remove your iCloud copy, which you can delete in your iPhone’s iCloud storage settings.</p><p>Settings → Your data → Export saves your transcripts and reports as one readable file. Recordings are not included. Anyone who has the file can read it.</p></section>
    <section id="people"><h2>7. Other people & children</h2><p>Only record other people if they know and agree. The law where you live may require it.</p><p>Verbatimly is not made for children, and we do not knowingly collect information from them. If you think a child has used it, email us and we will delete what our server holds.</p></section>
    <section id="beta"><h2>8. Testing & purchases</h2><p>This version has no account and no sign-in, and nothing is for sale. If we add accounts or purchases, we will update this page first.</p><p>If you test through Apple’s TestFlight, Apple handles your invitation and shares crash reports and the feedback you send with us, under <a href="https://www.apple.com/legal/privacy/">Apple’s privacy policy</a>.</p></section>
    <section id="website"><h2>9. This website & support</h2><p>These pages have no ads, analytics or tracking cookies. The hosting company processes ordinary connection details, such as your internet address and the page you asked for, to deliver the site. See <a href="https://www.hostinger.com/legal/privacy-policy">Hostinger’s privacy policy</a>.</p><p>If you email <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>, we receive your address, your message and any attachments through Gmail, under <a href="https://policies.google.com/privacy">Google’s privacy policy</a>. We use them to help you, and delete them when they are no longer needed for that or for a legal reason.</p></section>
    <section id="contact"><h2>10. Changes & contact</h2><p>If what the app does with your information changes, we will update this page and its date. Depending on where you live, you may have the right to see, correct or delete the information we hold, or to complain to a privacy regulator.</p><p>Developer: {site.developerName}. Privacy and support: <a href={`mailto:${site.supportEmail}?subject=Verbatimly%20privacy`}>{site.supportEmail}</a>.</p></section>
  </DocumentLayout>;
}
