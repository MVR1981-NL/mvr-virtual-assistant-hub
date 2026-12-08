import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, AlertTriangle } from "lucide-react";
import { SiteLayout, Section, Eyebrow } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/cmr-checklist")({
  head: () => pageHead(
    "CMR Checklist - Staat alles op je CMR? | MVR",
    "Vink in 1 minuut af of je CMR compleet is voor vertrek. Verplichte velden, handtekeningen en wachttijd log. Gratis voor transporteurs.",
    "/cmr-checklist",
  ),
  component: CmrChecklist,
});

const ITEMS = [
  { id: "afzender", label: "Afzender (naam + adres) staat erop", tip: "Volledige naam en adres van de afzender." },
  { id: "geadresseerde", label: "Geadresseerde / ontvanger staat erop", tip: "Naam en losadres van de ontvanger." },
  { id: "vervoerder", label: "Vervoerder (naam + adres) staat erop", tip: "Volledige naam en adres van de vervoerder, volgens artikel 6 CMR." },
  { id: "datum", label: "Plaats en datum van opmaak staan erop", tip: "Waar en wanneer de CMR is opgemaakt." },
  { id: "inontvangst", label: "Plaats en datum van inontvangstneming staan erop", tip: "Waar en wanneer de goederen in ontvangst zijn genomen." },
  { id: "goederen", label: "Omschrijving goederen staat erop", tip: "Wat vervoer je precies? Omschrijving moet kloppen met je lading." },
  { id: "colli", label: "Aantal colli / pallets staat erop", tip: "Aantal pallets of colli, moet kloppen met wat er geladen is." },
  { id: "gewicht", label: "Bruto gewicht staat erop", tip: "Gewicht in kg, inclusief verpakking." },
  { id: "kenteken", label: "Kenteken trekker + oplegger staat erop", tip: "Kentekens van beide, niet alleen de trekker." },
  { id: "handtekening_afzender", label: "Handtekening afzender staat erop", tip: "Afzender heeft getekend bij laden." },
  { id: "handtekening_vervoerder", label: "Handtekening vervoerder / chauffeur staat erop", tip: "Jij als vervoerder tekent ook." },
  { id: "voorbehoud", label: "Voorbehoud / schade direct genoteerd", tip: "Zie je schade of ontbreekt er iets? Schrijf het er direct bij. Zo voorkom je discussie achteraf." },
  { id: "foto", label: "Foto van CMR gemaakt", tip: "Maak een foto voor je eigen administratie, voor je wegrijdt." },
  { id: "wachttijd", label: "Wachttijd gelogd (aankomst + start laden)", tip: "Log tijd + kenteken + GPS volgens de afspraken met je opdrachtgever. Een duidelijke registratie helpt als er discussie ontstaat over de factuur." },
];

function CmrChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const done = Object.values(checked).filter(Boolean).length;
  const total = ITEMS.length;
  const allDone = done === total;
  const toggle = (id: string) => setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <SiteLayout>
      <Section>
        <img src="/site-assets/Package.jpg" alt="Pakket met CMR document" className="w-full h-64 object-cover rounded-2xl mb-8" />
        <Eyebrow>Gratis tool - Transport &amp; Logistiek</Eyebrow>
        <h1 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">CMR Checklist</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">Staat alles op je CMR wat er op moet staan? Vink af voor je vertrekt. 1 fout of ontbrekende handtekening kan je later een schadeclaim of discussie over je wachttijd kosten.</p>
        <p className="mt-2 max-w-2xl text-xs text-muted-foreground">Dit is een praktische checklist, geen juridisch advies. Twijfel je? Vraag de gratis CMR-check aan.</p>
        <div className="mt-8 rounded-xl border bg-card p-6">
          <div className="flex items-center justify-between">
            <p className="font-semibold">{done} van {total} afgevinkt</p>
            <p className="text-sm text-muted-foreground">{allDone ? "Alle punten afgevinkt" : `${Math.round((done / total) * 100)}% afgevinkt`}</p>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-muted overflow-hidden">
            <div className={`h-full transition-all ${allDone ? "bg-green-500" : "bg-primary"}`} style={{ width: `${(done / total) * 100}%` }} />
          </div>
        </div>
        <div className={`mt-6 rounded-xl border p-6 ${allDone ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"}`}>
          {allDone ? (
            <p className="font-semibold flex gap-2"><Check className="h-5 w-5 text-green-600" /> Alle punten in deze checklist afgevinkt - je kan vertrekken. Bewaar je foto goed.</p>
          ) : (
            <p className="font-semibold flex gap-2"><AlertTriangle className="h-5 w-5 text-amber-600" /> Nog {total - done} punt(en) open - check ze voor je vertrekt.</p>
          )}
        </div>
        <div className="mt-6 space-y-3">
          {ITEMS.map((item) => (
            <label key={item.id} className={`flex cursor-pointer gap-3 rounded-xl border bg-card p-5 ${checked[item.id] ? "border-green-200 bg-green-50/50" : ""}`}>
              <input type="checkbox" checked={!!checked[item.id]} onChange={() => toggle(item.id)} className="mt-1 h-5 w-5 accent-green-600" />
              <span>
                <span className="font-semibold block">{item.label}</span>
                <span className="text-sm text-muted-foreground">{item.tip}</span>
              </span>
            </label>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild><Link to="/wachttijd-calculator">Bereken je wachttijd <ArrowRight /></Link></Button>
          <Button asChild variant="outline"><Link to="/transport-tools">Alle transport tools</Link></Button>
        </div>

        <div className="mt-8 rounded-xl bg-navy p-6 text-navy-foreground shadow-card">
          <h2 className="text-lg font-bold">Gratis CMR-check: Laat één CMR nakijken</h2>
          <p className="mt-2 text-sm text-navy-muted">Vertel kort waar je over twijfelt. Ik reageer persoonlijk en laat je weten hoe je de vrachtbrief kunt delen. Je krijgt terug welke gegevens aandacht vragen en wat je eventueel kunt aanpassen. Geen verkoopgesprek, gewoon een check.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button asChild className="h-auto whitespace-normal bg-white py-3 text-slate-900 hover:bg-slate-100"><Link to="/contact" search={{ type: "cmr" }} onClick={() => { try { sessionStorage.setItem("mvr_prefill", "Ik wil gebruik maken van de gratis CMR-check. Ik twijfel over: "); } catch {} }}>Vraag een CMR-check aan <ArrowRight /></Link></Button>
            <Button asChild variant="outline" className="h-auto whitespace-normal border-white/30 bg-transparent py-3 text-white hover:bg-white/10 hover:text-white"><Link to="/diensten">Bekijk wat ik overneem</Link></Button>
          </div>
          <p className="mt-3 text-xs text-navy-muted">Vrijblijvend - je bericht staat al voor je klaar.</p>
        </div>
      </Section>
    </SiteLayout>
  );
}
