export const TRAITS = ["Openness","Conscientiousness","Extraversion","Agreeableness","Emotional Stability","Honesty-Humility"];
export const QUESTIONS = [
  { id:1, text:"I enjoy exploring new ideas and unconventional perspectives.", trait:"Openness", dir:1 },
  { id:2, text:"I prefer routine over novelty.", trait:"Openness", dir:-1 },
  { id:3, text:"I actively seek out art, music, or literature that challenges me.", trait:"Openness", dir:1 },
  { id:4, text:"I keep my tasks and spaces organized.", trait:"Conscientiousness", dir:1 },
  { id:5, text:"I often procrastinate important tasks.", trait:"Conscientiousness", dir:-1 },
  { id:6, text:"People can rely on me to follow through.", trait:"Conscientiousness", dir:1 },
  { id:7, text:"I feel energized by social gatherings.", trait:"Extraversion", dir:1 },
  { id:8, text:"I avoid initiating conversations with strangers.", trait:"Extraversion", dir:-1 },
  { id:9, text:"I speak up confidently in groups.", trait:"Extraversion", dir:1 },
  { id:10, text:"I try to see the best in people, even when we disagree.", trait:"Agreeableness", dir:1 },
  { id:11, text:"I can be blunt even if it hurts feelings.", trait:"Agreeableness", dir:-1 },
  { id:12, text:"I cooperate easily and avoid unnecessary conflict.", trait:"Agreeableness", dir:1 },
  { id:13, text:"I stay calm under pressure.", trait:"Emotional Stability", dir:1 },
  { id:14, text:"I often ruminate on worries or mistakes.", trait:"Emotional Stability", dir:-1 },
  { id:15, text:"I recover quickly from setbacks.", trait:"Emotional Stability", dir:1 },
  { id:16, text:"I avoid manipulating people to get what I want.", trait:"Honesty-Humility", dir:1 },
  { id:17, text:"I deserve special treatment compared to others.", trait:"Honesty-Humility", dir:-1 },
  { id:18, text:"I value fairness even when it costs me.", trait:"Honesty-Humility", dir:1 },
];
export function computeScores(responses){
  const accum = Object.fromEntries(TRAITS.map(t=>[t,{sum:0,count:0}]));
  for (const q of QUESTIONS){
    const raw = responses[q.id] ?? 3;
    const val = q.dir===1 ? raw : (6-raw);
    accum[q.trait].sum += val;
    accum[q.trait].count += 1;
  }
  return TRAITS.map(trait=>{
    const {sum,count}=accum[trait];
    const avg = sum / count;
    const pct = Math.round(((avg-1)/4)*100);
    return { trait, score: Math.max(0, Math.min(100, pct)) };
  });
}
export function saveSnapshot(scores){
  const key="mosaicmind-history";
  const prev=JSON.parse(localStorage.getItem(key)||"[]");
  const entry={ts:new Date().toISOString(),scores};
  const next=[...prev,entry];
  localStorage.setItem(key,JSON.stringify(next));
  return next;
}
export function loadHistory(){
  const key="mosaicmind-history";
  return JSON.parse(localStorage.getItem(key)||"[]");
}
