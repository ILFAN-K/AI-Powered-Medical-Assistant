export function Timeline({ entries = [] }) {
  if (entries.length === 0) {
    return <div className="text-sm text-slate-500 italic p-4 bg-slate-50 rounded-xl">No symptom history available.</div>;
  }

  return (
    <div className="space-y-4">
      {entries.map((entry, idx) => (
        <div key={idx} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mt-1.5 ring-4 ring-blue-50" />
            {idx !== entries.length - 1 && <div className="w-0.5 h-full bg-slate-200 mt-2" />}
          </div>
          <div className="pb-4 flex-1">
            <p className="text-xs font-semibold text-slate-400 mb-1.5">{entry.date}</p>
            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
              <h4 className="font-medium text-slate-800 text-sm">{entry.title}</h4>
              <p className="text-sm text-slate-600 mt-1">{entry.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
