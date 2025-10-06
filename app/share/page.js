"use client";
export const dynamic = "force-dynamic";
import { useSearchParams } from "next/navigation";
import { decodeProfile } from "../../components/share";
import RadarCard from "../../components/RadarCard";
import "../../styles/globals.css";

export default function SharePage(){
  const params = useSearchParams();
  const data = decodeProfile(params.get("d") || "");
  if (!data || !Array.isArray(data.scores)){
    return (
      <main className="max-w-3xl mx-auto p-6 space-y-4">
        <h1 className="text-2xl font-bold">Shared Mosaic</h1>
        <p className="text-gray-600">This link is missing or has invalid data.</p>
      </main>
    );
  }
  const { name = "Anonymous", note = "", scores } = data;
  return (
    <main className="max-w-4xl mx-auto p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{name}'s Mosaic</h1>
          <p className="text-gray-600">A shareable MosaicMind snapshot</p>
        </div>
      </header>

      <section className="grid md:grid-cols-2 gap-6">
        <RadarCard scores={scores} />
        <div className="rounded-2xl bg-white shadow p-4">
          <h3 className="text-lg font-semibold mb-2">Trait Breakdown</h3>
          <ul className="space-y-2">
            {scores.map(s => (
              <li key={s.trait} className="flex justify-between border-b pb-1">
                <span>{s.trait}</span>
                <span className="font-semibold">{s.score}</span>
              </li>
            ))}
          </ul>
          {note ? (
            <div className="mt-4">
              <h4 className="font-semibold">Note</h4>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{note}</p>
            </div>
          ) : null}
        </div>
      </section>

      <footer className="text-sm text-gray-500">
        <p>Generated with MosaicMind (MVP).</p>
      </footer>
    </main>
  );
}
