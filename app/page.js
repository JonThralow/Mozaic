"use client";
import { useMemo, useState, useEffect } from "react";
import { QUESTIONS, computeScores, saveSnapshot, loadHistory } from "../components/scoring";
import { encodeProfile } from "../components/share";
import RadarCard from "../components/RadarCard";
import TrendCard from "../components/TrendCard";
import "../styles/globals.css";

function Likert({ value, onChange }){
  return (
    <div className="flex gap-2">
      {[1,2,3,4,5].map(v=>(
        <button key={v} onClick={()=>onChange(v)}
          className={"px-3 py-1 rounded border " + (value===v ? "bg-gray-900 text-white":"bg-white")}>
          {v}
        </button>
      ))}
    </div>
  );
}

export default function Page(){
  const [responses,setResponses]=useState({});
  const scores = useMemo(()=>computeScores(responses),[responses]);
  const [history,setHistory]=useState([]);
  useEffect(()=>{ setHistory(loadHistory()); }, []);
  const completionPct = Math.round((Object.keys(responses).length / QUESTIONS.length) * 100);

  return (
    <main className="max-w-5xl mx-auto p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">MosaicMind — Personality Mosaic (MVP)</h1>
          <p className="text-gray-600">Answer 18 quick questions. Your profile updates live and can evolve over time.</p>
        </div>
        <a href="https://vercel.com/new" target="_blank" className="text-sm underline">Deploy on Vercel</a>
      </header>

      <section className="grid md:grid-cols-2 gap-6">
        <RadarCard scores={scores}/>
        <TrendCard history={history}/>
      </section>

      <section className="rounded-2xl bg-white shadow p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Questionnaire</h2>
          <span className="text-sm text-gray-500">{completionPct}% complete</span>
        </div>
        <div className="mt-4 grid gap-4">
          {QUESTIONS.map(q=>(
            <div key={q.id} className="p-3 rounded-lg border bg-gray-50">
              <p className="mb-2">{q.id}. {q.text}</p>
              <Likert value={responses[q.id]} onChange={(v)=>setResponses(prev=>({...prev,[q.id]:v}))}/>
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-3 flex-wrap">
          <button onClick={()=>{const next=saveSnapshot(scores); setHistory(next);}}
            className="px-4 py-2 rounded-2xl shadow bg-black text-white">Save Snapshot</button>
          <button onClick={()=>setResponses({})}
            className="px-4 py-2 rounded-2xl shadow bg-white border">Reset Answers</button>
          <button onClick={()=>{localStorage.removeItem("mosaicmind-history"); setHistory([]);}}
            className="px-4 py-2 rounded-2xl shadow bg-white border">Clear History</button>
          <button onClick={()=>{
            const name = prompt("Name to display on your shared profile (optional):") || "Anonymous";
            const note = prompt("Add an optional note (e.g., context or goals):") || "";
            const payload = { name, note, scores };
            const d = encodeProfile(payload);
            const url = `${window.location.origin}/share?d=${d}`;
            navigator.clipboard?.writeText(url);
            alert("Share link copied to clipboard:\n\n"+url);
          }}
            className="px-4 py-2 rounded-2xl shadow bg-indigo-600 text-white">Create Share Link</button>
        </div>
      </section>

      <section className="text-sm text-gray-500">
        <h3 className="font-semibold mb-2">About this MVP</h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>6 core traits inspired by Big Five + Honesty-Humility.</li>
          <li>Reverse-keyed items to reduce acquiescence bias.</li>
          <li>Live scoring → interactive radar chart.</li>
          <li>Snapshots build a personal trendline over time.</li>
        </ul>
      </section>
    </main>
  );
}
