
import { Monitor } from "lucide-react";

export default function ApplicationPreview({ application }) {
  const image = application.preview?.image;

  return (
    <div className="relative rounded-[30px] border border-white/10 bg-gradient-to-br from-blue-500/15 via-indigo-500/10 to-purple-500/15 p-4 sm:p-6">

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020] shadow-2xl">

        {image ? (
          <img
            src={image}
            alt={`${application.name} application preview`}
            className="block aspect-video w-full object-contain"
          />
        ) : (
          <div className="flex aspect-video flex-col items-center justify-center gap-4">
            <Monitor size={48} className="text-blue-300" />
            <h3 className="text-lg font-semibold">
              {application.name}
            </h3>
            <p className="text-sm text-slate-500">
              Application preview coming soon
            </p>
          </div>
        )}

        <div className="border-t border-white/10 px-4 py-3">
          <p className="text-center text-xs text-slate-400">
            {application.name} — Application Preview
          </p>
        </div>

      </div>
    </div>
  );
}