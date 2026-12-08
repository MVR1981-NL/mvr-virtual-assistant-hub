import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Mail, Phone, MessageCircle, Linkedin } from "lucide-react";
import { SiteLayout, PageHero, Section } from "@/components/site/SiteLayout";
import { LeadForm } from "@/components/site/forms";
import { pageHead, SITE } from "@/lib/site";

const search = z.object({ type: z.preprocess((val) => typeof val === "string" ? val.toLowerCase() : val, z.enum(["cmr", "check", "capaciteit", "vraag", "algemeen"]).optional().catch("vraag")), pakket: z.preprocess((val) => typeof val === "string" ? val.toLowerCase() : val, z.enum(["flex10", "flex20", "flex25", "sprint"]).optional().catch(undefined)) });

export const Route = createFileRoute("/contact")({
  validateSearch: search,
  head: () => pageHead(
    "Contact & gratis check | MVR Logistiek & Douane",
    "Vraag de gratis check aan of vertel welke logistieke of douane-werkzaamheden blijven liggen. Reactie van Marcel persoonlijk, ook via 【entity-WhatsApp¦canonical_name=WhatsApp】.", "/contact"),
  component: Contact,
});

const PAKKET_LABELS: Record<string, string> = {
  flex10: "FLEX 10",
  flex20: "FLEX 20",
  flex25: "FLEX 25",
  sprint: "Piek & achterstand Sprint",
};

function Contact() {
  const { type, pakket } = Route.useSearch();
  const pakketLabel = pakket ? PAKKET_LABELS[pakket] : null;
  const isCmr = type === "cmr" || type === "check";
  const formType = isCmr ? "check" : type === "capaciteit" ? "capaciteit" : "vraag";
  return (
    <SiteLayout>
      <PageHero
        eyebrow={isCmr ? "Gratis CMR-check" : "Contact"}
        title={isCmr ? "Laat één CMR nakijken" : "Vertel wat blijft liggen"}
        intro={isCmr ? "Vertel kort waar je over twijfelt. Ik reageer persoonlijk en laat je weten hoe je de vrachtbrief veilig kunt delen." : "Vertel kort welke werkzaamheden blijven liggen. Marcel neemt persoonlijk contact met je op om te kijken of er een match is."}
      />
      <Section className="pt-0 md:pt-0">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {isCmr && (
              <div className="relative z-10 mb-5 rounded-xl border border-amber-200 bg-amber-50 p-5 shadow-card">
                <p className="font-semibold text-slate-900">Gratis CMR-check - Laat één CMR nakijken</p>
                <p className="mt-1 text-sm text-slate-600">Vertel kort waar je over twijfelt. Ik reageer persoonlijk en laat je weten hoe je de vrachtbrief veilig kunt delen, bijvoorbeeld via e-mail of WhatsApp. Je krijgt terug welke gegevens aandacht vragen en wat je eventueel moet aanpassen. Je hoeft je CMR dus niet hier te uploaden.</p>
              </div>
            )}
            {pakketLabel && (
              <div className="relative z-10 mb-5 rounded-xl border border-amber-200 bg-amber-50 p-5 shadow-card">
                <p className="font-semibold text-slate-900">Je vraagt naar {pakketLabel}</p>
                <p className="mt-1 text-sm text-slate-600">Vertel kort welk werk blijft liggen en wanneer dat vooral speelt. Ik lees je bericht zelf en laat weten welke taken ik kan overnemen en welke informatie ik daarvoor nodig heb.</p>
              </div>
            )}
            <LeadForm key={`${formType}-${pakket ?? ""}`} initialType={formType} initialPakket={pakket} />
          </div>
          <aside className="space-y-4">
            <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl bg-whatsapp p-5 text-whatsapp-foreground shadow-card">
              <MessageCircle className="h-7 w-7" /><span><span className="block font-semibold">WhatsApp</span><span className="text-sm opacity-90">Snel even schakelen</span></span>
            </a>
            <div className="space-y-4 rounded-xl border bg-card p-6 text-sm">
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-primary"><Mail className="h-5 w-5 text-primary" />{SITE.email}</a>
              <a href={`tel:${SITE.phone}`} className="flex items-center gap-3 hover:text-primary"><Phone className="h-5 w-5 text-primary" />{SITE.phoneDisplay}</a>
              <a href={SITE.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-primary"><Linkedin className="h-5 w-5 text-primary" />LinkedIn</a>
              <p className="border-t pt-4 text-muted-foreground">Telefonisch contact bij voorkeur op afspraak. Werkzaamheden worden op afgesproken momenten uitgevoerd.</p>
            </div>
          </aside>
        </div>
      </Section>
    </SiteLayout>
  );
}
