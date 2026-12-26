// Sends one gift to the email saved for this visitor. The page only picks which gift.
const OPPS=[
 {n:"Durban International Film Festival",close:[2027,1,15],t:"Get your film screened in South Africa in July. Takes shorts and student films from anywhere, and African features and documentaries.",who:"Films finished after 1 January 2026. Entry is $8 for student films and $12 for shorts.",u:"https://filmfreeway.com/durbanfilmfest",a:"Enter on FilmFreeway"},
 {n:"African Creative Leadership Programme",close:[2027,1,15],t:"A free four-week online fellowship in February, with weekly mentorship and help to run your own community project.",who:"Africans already doing creative work in their community. About 15 to 20 places.",u:"https://www.writerstrust.org/aclp-2027-call-for-applications/",a:"Read the call and apply"},
 {n:"FATE Foundation youth incubation",close:[2027,1,16],t:"Six months of free business training and mentorship from March, with access to grants.",who:"Nigerians aged 18 to 35 who live in Lagos and run or want to start a business.",u:"https://yeip.fatefoundation.org/",a:"Apply on their site"},
 {n:"Alternativa Film Festival",close:[2027,3,1],t:"$120,000 across seven awards. Two short film awards of $10,000 each are only for African filmmakers.",who:"Films finished after 1 January 2026. Free to enter.",u:"https://alternativa.film/festival/open-call-2027",a:"See the open call"},
 {n:"Nigeria Prize for Creative Arts",close:[2027,4,30],opens:"Opens 1 Feb",from:[2027,2,1],t:"$20,000 for a documentary of up to 20 minutes on the theme “Nigeria Unseen”. Start filming now, entries open on 1 February.",who:"Nigerian filmmakers aged 18 to 35, wherever you live.",u:"https://www.qed.ng/nigeria-prize-for-creative-arts-announces-2027-theme-opens-submissions-in-february/",a:"Read about the prize"}
];
const GUIDE={
 filmmaker:[["This week","Pick one job to be known for","Directing, writing, camera, sound or editing. You can change it later, but people call you for one thing first."],
  ["January","Finish one film under five minutes","Use the phone you have. Buy a small mic before a better camera, because people forgive a soft picture but not bad sound."],
  ["February","Get on someone else's set","Offer to help with sound, continuity or production. Ask for your name in the credits."],
  ["Before you share it","Put ownership in writing","Agree who owns the film and how money is split, even with friends. Keep your project files and dated drafts."],
  ["March","Send it out","Enter three festivals, starting with ones that take shorts and student films. Send private links with a password, never open ones."],
  ["End of March","Put your best work in one link","Two or three pieces, each with one line on what you did."]],
 creator:[["This week","Choose one topic and one viewer","Write down who you are talking to and what they get from watching you."],
  ["January","Post on a rhythm you can keep","Two good videos every week beat seven in one week and then silence. Record several in one day."],
  ["February","Study your own numbers","Look at your last ten videos. Find where people stop watching and fix that part first."],
  ["March","Make a one-page media kit","Your audience, your three best posts, what a brand can book and what it costs."],
  ["Before any brand deal","Get it in writing","What you will post, how long they can use it and when they pay you."],
  ["Always","Keep your originals","Raw files with dates help you prove a video is yours when someone reposts it."]],
 musician:[["This week","Choose three songs that show who you are","Use them everywhere: your bio, your demo and your shows."],
  ["Before you release","Agree the splits in writing","Write down who wrote, produced and performed, and what share each person gets."],
  ["January","Put one song out properly","Release it through a distributor so it reaches the streaming apps, with clean artwork and the right credits."],
  ["February","Register your songs","Join a collecting society and register your songs, so you can be paid when they play in public."],
  ["March","Play live twice","Small shows count. Film both and post the best minute."],
  ["End of March","Make a one-page press kit","Your photo, three links, a short bio and how to book you."]],
 entrepreneur:[["This week","Write the problem in one sentence","Then talk to ten people who have it before you build anything."],
  ["January","Sell the smallest version","One service, one price and one customer who pays."],
  ["February","Sort the paperwork","Register the business with CAC, open a business account and write one simple contract you can reuse."],
  ["February","Know what you own","List the scripts, footage, designs and names your business makes, and who owns each one."],
  ["March","Apply for one programme","Pick one from the opportunities gift and give it a full week."],
  ["End of March","Track three numbers","Money in, money out, and customers who came back."]]
};
const PROTECT=[["Keep your proof","Save project files, drafts and dates somewhere safe."],["Send films carefully","Use a password, turn off downloads and put the viewer's name on the picture."],["Register your work","In Nigeria you own the copyright without registering. Registering with the Nigerian Copyright Commission makes it easier to prove."],["If it leaks, collect evidence first","Screenshot the link, the account and the date before you report it."]];
const LINKS = [
  ["web", "Website", "https://www.fairplay.africa/"],
  ["whatsapp", "WhatsApp community", "https://chat.whatsapp.com/HSYe89gMKlxFCDh2yMVZOz?s=cl&p=a&iam=2"],
  ["instagram", "Instagram", "https://www.instagram.com/fair.playafrica/"],
  ["x", "X", "https://x.com/fairplay_africa"],
  ["linkedin", "LinkedIn", "https://www.linkedin.com/company/fair-play-africa/"],
];
const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, apikey, authorization",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (status: number) => new Response(null, { status, headers: CORS });

type Item = { title: string; note?: string; text?: string; url?: string; cta?: string };

function content(gift: string, role: string): { intro: string; items: Item[] } {
  if (gift === "opportunities") {
    const now = Date.now();
    return {
      intro: "Here are opportunities you can still go for.",
      items: OPPS.filter((o) => Date.UTC(o.close[0], o.close[1] - 1, o.close[2], 23) > now).map((o) => ({
        title: o.n, note: `Closes ${o.close[2]} ${MONTHS[o.close[1] - 1]} ${o.close[0]}`, text: `${o.t} ${o.who}`, url: o.u, cta: o.a,
      })),
    };
  }
  if (gift === "career") {
    const plan = (GUIDE as Record<string, string[][]>)[role] ?? GUIDE.creator;
    return { intro: "Here is your plan for the first 90 days of 2027.", items: plan.map(([note, title, text]) => ({ note, title, text })) };
  }
  return { intro: "Here is how to protect your work.", items: PROTECT.map(([title, text]) => ({ title, text })) };
}

const SITE = "https://xmas.fairplay.africa/email";
const h = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function render(name: string, intro: string, items: Item[]) {
  const cards = items.map((i) => `<tr><td style="padding:0 24px 14px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2fbfb;border-radius:14px;border-left:5px solid #e4734f"><tr><td style="padding:16px 18px">
${i.note ? `<div style="font-size:12px;font-weight:bold;color:#b4512f;text-transform:uppercase;letter-spacing:1px">${h(i.note)}</div>` : ""}
<div style="font-size:18px;font-weight:bold;color:#144c58;padding:4px 0">${h(i.title)}</div>
${i.text ? `<div style="font-size:15px;line-height:23px;color:#33484d">${h(i.text)}</div>` : ""}
${i.url ? `<div style="padding-top:12px"><a href="${h(i.url)}" style="display:inline-block;background:#144c58;color:#ffffff;text-decoration:none;font-weight:bold;font-size:14px;padding:11px 18px;border-radius:999px">${h(i.cta ?? "Open")}</a></div>` : ""}
</td></tr></table></td></tr>`).join("");
  const links = LINKS.map(([icon, label, url]) => `<tr><td style="padding:7px 10px 7px 0"><a href="${url}"><img src="${SITE}/${icon}.png" width="22" height="22" alt="" style="display:block"></a></td><td><a href="${url}" style="font-size:15px;color:#144c58;text-decoration:none">${label}</a></td></tr>`).join("");
  return `<!doctype html><html><body style="margin:0;background:#e9f3f4;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:20px 10px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:20px;overflow:hidden">
<tr><td style="background:#144c58;padding:30px 24px"><img src="${SITE}/logo.png" width="80" alt="FAIRPLAY AFRICA" style="display:block;color:#ffffff">
<div style="font-size:28px;line-height:34px;font-weight:bold;color:#ffffff;padding-top:22px">Merry Christmas${name ? ", " + h(name) : ""}</div>
<div style="font-size:16px;color:#65d6d6;padding-top:8px">${h(intro)}</div></td></tr>
<tr><td style="height:6px;background:#e4734f;font-size:0">&nbsp;</td></tr><tr><td style="height:22px"></td></tr>
${cards}
<tr><td style="padding:14px 24px 28px;border-top:1px solid #dceaec"><div style="font-size:16px;font-weight:bold;color:#144c58;padding-bottom:8px">Find FAIRPLAY AFRICA</div><table role="presentation" cellpadding="0" cellspacing="0">${links}</table></td></tr>
</table></td></tr></table></body></html>`;
}

const db = (query: string, init: RequestInit = {}) => {
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  return fetch(`${Deno.env.get("SUPABASE_URL")}/rest/v1/xmas?${query}`, {
    ...init,
    headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=representation" },
  });
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return reply(204);
  if (req.method !== "POST") return reply(405);
  const { id, gift } = await req.json().catch(() => ({}));
  if (!/^[0-9a-f-]{36}$/i.test(id ?? "") || !["opportunities", "career", "protect"].includes(gift)) return reply(400);

  const found = await db(`id=eq.${id}&select=email,call_name,role,gifts_emailed`);
  if (!found.ok) return reply(500);
  const [row] = await found.json();
  if (!row?.email) return reply(404);

  // One copy of each gift per email address.
  const prior = await db(`email=eq.${encodeURIComponent(row.email)}&gifts_emailed=cs.{${gift}}&select=id&limit=1`);
  if (!prior.ok) return reply(500);
  if ((await prior.json()).length) return reply(200);

  const claim = await db(`id=eq.${id}&gifts_emailed=not.cs.{${gift}}`, {
    method: "PATCH",
    body: JSON.stringify({ gifts_emailed: [...row.gifts_emailed, gift] }),
  });
  if (!claim.ok) return reply(500);
  if (!(await claim.json()).length) return reply(200);

  const name = String(row.call_name ?? "").replace(/[^\p{L}\p{M} '-]/gu, "").slice(0, 40).trim();
  const { intro, items } = content(gift, row.role);
  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: Deno.env.get("MAIL_FROM") ?? "FAIRPLAY AFRICA <gift@fairplay.africa>",
      to: [row.email],
      subject: "Your Christmas gift from FAIRPLAY AFRICA",
      html: render(name, intro, items),
      text: `Merry Christmas${name ? ", " + name : ""}. ${intro}\n\n` +
        items.map((i) => [i.title, i.note, i.text, i.url].filter(Boolean).join("\n")).join("\n\n") +
        "\n\n" + LINKS.map(([, label, url]) => `${label}: ${url}`).join("\n"),
    }),
  });
  if (!sent.ok) {
    console.error(await sent.text());
    await db(`id=eq.${id}`, { method: "PATCH", body: JSON.stringify({ gifts_emailed: row.gifts_emailed }) });
    return reply(502);
  }
  return reply(200);
});