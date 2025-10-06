"use client";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function TrendCard({ history }) {
  // Transform history into per-trait time series
  const traits = history[0]?.scores?.map(s => s.trait) || [];
  const data = history.map(h => {
    const row = { ts: new Date(h.ts).toLocaleString() };
    h.scores.forEach(s => { row[s.trait] = s.score; });
    return row;
  });
  return (
    <div className="rounded-2xl bg-white shadow p-4">
      <h3 className="text-lg font-semibold mb-2">Mosaic Over Time</h3>
      <div className="w-full h-80">
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="ts" hide={data.length > 12} />
            <YAxis domain={[0,100]} />
            <Tooltip />
            <Legend />
            {traits.map((t) => (
              <Line key={t} type="monotone" dataKey={t} dot={false} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
