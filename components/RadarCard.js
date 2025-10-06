"use client";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";

export default function RadarCard({ scores }) {
  const data = scores.map(s => ({ trait: s.trait, value: s.score }));
  return (
    <div className="rounded-2xl bg-white shadow p-4">
      <h3 className="text-lg font-semibold mb-2">Your Mosaic (Radar)</h3>
      <div className="w-full h-80">
        <ResponsiveContainer>
          <RadarChart data={data}>
            <PolarGrid />
            <PolarAngleAxis dataKey="trait" />
            <PolarRadiusAxis angle={30} domain={[0, 100]} />
            <Radar name="You" dataKey="value" fillOpacity={0.4} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
