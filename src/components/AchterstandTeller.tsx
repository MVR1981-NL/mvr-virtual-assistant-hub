import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";

function Row({
  label,
  count,
  setCount,
  minutes,
  setMinutes,
  maxCount = 20,
}: {
  label: string;
  count: number;
  setCount: (v: number) => void;
  minutes: number;
  setMinutes: (v: number) => void;
  maxCount?: number;
}) {
  return (
    <div className="rounded-xl border bg-white p-5 text-slate-900 shadow-sm">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-semibold text-slate-900">{label}</h3>
        <p className="text-sm text-slate-600">
          <span className="font-display text-lg font-bold text-slate-900">{count}×</span> per week · {minutes} min per stuk
        </p>
      </div>
      <label className="mt-4 block text-xs font-medium text-slate-600">Aantal per week: {count}</label>
      <input
        type="range"
        min={0}
        max={maxCount}
        step={1}
        value={count}
        onChange={(e) => setCount(Number(e.target.value))}
        className="mt-1 w-full accent-orange-500"
      />
      <label className="mt-3 block text-xs font-medium text-slate-600">Minuten per stuk: {minutes}</label>
      <input
        type="range"
        min={5}
        max={60}
        step={5}
        value={minutes}
        onChange={(e) => setMinutes(Number(e.target.value))}
        className="mt-1 w-full accent-orange-500"
      />
    </div>
  );
}

export function AchterstandTeller() {
  const [cmrCount, setCmrCount] = useState(5);
  const [cmrMin, setCmrMin] = useState(15);
  const [dossierCount, setDossierCount] = useState(3);
  const [dossierMin, setDossierMin] = useState(30);
  const [updateCount, setUpdateCount] = useState(8);
  const [updateMin, setUpdateMin] = useState(10);

  const { urenWeek, urenMaand, advies, adviesPakket } = useMemo(() => {
    const minWeek = cmrCount * cmrMin + dossierCount * dossierMin + updateCount * updateMin;
    const week = minWeek / 60;
    const maand = week * 4.33;
    if (maand <= 0.1) return { urenWeek: week, urenMaand: maand, advies: "Niks dat blijft liggen? Dan loopt het lekker.", adviesPakket: "" };
    if (maand <= 10) return { urenWeek: week, urenMaand: maand, advies: "Dit past in FLEX 10: 10 uur gereserveerde capaciteit per maand.", adviesPakket: "FLEX 10" };
    if (maand <= 20) return { urenWeek: week, urenMaand: maand, advies: "Dit past in FLEX 20: 20 uur gereserveerde capaciteit per maand.", adviesPakket: "FLEX 20" };
    if (maand <= 25) return { urenWeek: week, urenMaand: maand, advies: "Dit past in FLEX 25: 25 uur gereserveerde capaciteit per maand.", adviesPakket: "FLEX 25" };
    return { urenWeek: week, urenMaand: maand, advies: "Dit is meer dan 25 uur per maand. Dan kijken we samen of een Sprint of een combinatie past.", adviesPakket: "Sprint" };
  }, [cmrCount, cmrMin, dossierCount, dossierMin, updateCount, updateMin]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <div className="rounded-2xl border bg-navy p-6 text-navy-foreground md:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">Hoeveel werk blijft er liggen?</p>
        <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">De rit is klaar. Het papierwerk nog niet.</h2>
        <p className="mt-3 max-w-2xl text-sm text-navy-foreground/80 md:text-base">
          Schuif even met je eigen week. Je ziet direct hoeveel uur je per maand kwijt bent aan werk dat blijft liggen - en welk FLEX-blok daarbij past.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Row label="CMR's die blijven liggen" count={cmrCount} setCount={setCmrCount} minutes={cmrMin} setMinutes={setCmrMin} />
          <Row label="Dossiers die openstaan" count={dossierCount} setCount={setDossierCount} minutes={dossierMin} setMinutes={setDossierMin} />
          <Row label="Klantupdates die wachten" count={updateCount} setCount={setUpdateCount} minutes={updateMin} setMinutes={setUpdateMin} />
        </div>

        <div className="mt-6 grid gap-4 rounded-xl bg-white/10 p-6 md:grid-cols-3 md:items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/70">Per week</p>
            <p className="font-display text-4xl font-bold">{urenWeek.toFixed(1)} uur</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-white/70">Per maand</p>
            <p className="font-display text-4xl font-bold text-orange-400">{urenMaand.toFixed(1)} uur</p>
          </div>
          <div>
            <p className="text-sm font-semibold">{advies}</p>
            <p className="mt-1 text-xs text-white/70">Op basis van jouw eigen invoer. Geen exacte berekening, maar een schatting van wat er blijft liggen.</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link to="/contact" search={{ type: "vraag" }} className="rounded-md bg-orange-500 px-5 py-3 text-center font-semibold text-white hover:brightness-110">
            Vertel wat blijft liggen
          </Link>
          <Link to="/tarieven" className="rounded-md border border-white/30 px-5 py-3 text-center font-semibold hover:bg-white/10">
            Bekijk FLEX-pakketten
          </Link>
        </div>
        <p className="mt-4 text-xs text-white/60">Wat zou jij morgenochtend graag al bijgewerkt terugzien als het vandaag druk is?</p>
      </div>
    </section>
  );
}
