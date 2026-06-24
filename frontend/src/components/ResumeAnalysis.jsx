function ResumeAnalysis({ analysis, loading }) {
  if (loading) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 text-center shadow-xl shadow-slate-900/20 backdrop-blur">
        <p className="text-lg text-slate-300">Analysis in progress...</p>
      </div>
    );
  }

  if (!analysis) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-900/20 backdrop-blur">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">ATS Score</p>
            <p className="mt-3 text-5xl font-semibold text-white">{analysis.score || 0}</p>
          </div>
          <div className="h-4 flex-1 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full rounded-full bg-cyan-400" style={{ width: `${analysis.score || 0}%` }} />
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-900/20 backdrop-blur">
          <h3 className="text-lg font-semibold text-white">Strengths</h3>
          <ul className="mt-4 space-y-3 text-slate-300">
            {analysis.strengths.length ? (
              analysis.strengths.map((item, index) => <li key={index} className="rounded-2xl bg-slate-950/80 p-3">{item}</li>)
            ) : (
              <li className="text-slate-500">No strengths identified.</li>
            )}
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-900/20 backdrop-blur">
          <h3 className="text-lg font-semibold text-white">Weaknesses</h3>
          <ul className="mt-4 space-y-3 text-slate-300">
            {analysis.weaknesses.length ? (
              analysis.weaknesses.map((item, index) => <li key={index} className="rounded-2xl bg-slate-950/80 p-3">{item}</li>)
            ) : (
              <li className="text-slate-500">No weaknesses identified.</li>
            )}
          </ul>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-900/20 backdrop-blur">
        <h3 className="text-lg font-semibold text-white">Suggested Improvements</h3>
        <ul className="mt-4 space-y-3 text-slate-300">
          {analysis.improvements.length ? (
            analysis.improvements.map((item, index) => <li key={index} className="rounded-2xl bg-slate-950/80 p-3">{item}</li>)
          ) : (
            <li className="text-slate-500">No improvement suggestions available.</li>
          )}
        </ul>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-900/20 backdrop-blur">
        <h3 className="text-lg font-semibold text-white">Recommended Roles</h3>
        <ul className="mt-4 space-y-3 text-slate-300">
          {analysis.recommendedRoles.length ? (
            analysis.recommendedRoles.map((item, index) => <li key={index} className="rounded-2xl bg-slate-950/80 p-3">{item}</li>)
          ) : (
            <li className="text-slate-500">No role recommendations available.</li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default ResumeAnalysis;
