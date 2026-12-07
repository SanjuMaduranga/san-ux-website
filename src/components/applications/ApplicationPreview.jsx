
import { Monitor } from "lucide-react";

export default function ApplicationPreview({ application }) {
  return (
    <div className="relative rounded-[30px] border border-white/10 bg-gradient-to-br from-blue-500/15 via-indigo-500/10 to-purple-500/15 p-5 sm:p-8">
      <div className="rounded-2xl border border-white/10 bg-[#0b1020] p-6 shadow-2xl">

        <div className="flex items-center gap-3 border-b border-white/10 pb-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600">
            <Monitor size={19} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">
              {application.name}
            </h3>
            <p className="text-[10px] text-slate-500">
              DESKTOP APPLICATION
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {["OVERVIEW", "FEATURES", "REPORTS"].map((item) => (
            <div
              key={item}
              className="rounded-xl bg-white/[0.04] p-3"
            >
              <p className="text-[9px] text-slate-400">
                {item}
              </p>
              <div className="mt-3 h-2 w-10 rounded bg-blue-400/50" />
            </div>
          ))}
        </div>

        <div className="mt-5 space-y-3">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-10 rounded-lg border border-white/5 bg-white/[0.035]"
            />
          ))}
        </div>

        <p className="mt-6 text-center text-[10px] text-slate-600">
          Illustrative product preview
        </p>

      </div>
    </div>
  );
}