export default function Loading(){return <div className="wrap grid-p py-8">{[1,2,3,4].map(i=><div key={i} className="h-72 animate-pulse rounded-2xl bg-soft"/>)}</div>}
