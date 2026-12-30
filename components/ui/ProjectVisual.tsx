import type { ProjectVisualKind } from "@/data/projects";

/**
 * Visuels de démonstration dessinés en code (aucune fausse capture d'écran).
 * Remplacés automatiquement par `image` quand un projet réel en fournit une.
 */

const Bar = ({ w, c = "bg-mist" }: { w: string; c?: string }) => <div className={`h-2 rounded-full ${c}`} style={{ width: w }} />;

function Window({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`flex h-full flex-col overflow-hidden rounded-xl border ${dark ? "border-white/10 bg-petrol-900" : "border-petrol-700/10 bg-white"} shadow-[0_20px_40px_-28px_rgba(6,43,58,0.6)]`}>
      <div className={`flex gap-1.5 border-b px-3 py-2 ${dark ? "border-white/10" : "border-petrol-700/10"}`}>
        <span className="h-2 w-2 rounded-full bg-apricot-400" />
        <span className="h-2 w-2 rounded-full bg-turquoise-400" />
        <span className="h-2 w-2 rounded-full bg-turquoise-200" />
      </div>
      <div className="flex-1 p-3">{children}</div>
    </div>
  );
}

export function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  let content: React.ReactNode;
  switch (kind) {
    case "booking":
      content = (
        <Window>
          <Bar w="45%" c="bg-petrol-700/80" />
          <div className="mt-3 grid grid-cols-7 gap-1">
            {Array.from({ length: 21 }).map((_, i) => (
              <div
                key={i}
                className={`aspect-square rounded ${i === 9 ? "bg-turquoise-500" : i === 15 ? "bg-apricot-400" : "bg-turquoise-50"}`}
              />
            ))}
          </div>
          <div className="mt-3 h-6 w-1/2 rounded-full bg-petrol-700" />
        </Window>
      );
      break;
    case "dashboard":
      content = (
        <Window>
          <div className="grid grid-cols-3 gap-2">
            {["bg-turquoise-50", "bg-apricot-100", "bg-turquoise-50"].map((c, i) => (
              <div key={i} className={`rounded-lg p-2 ${c}`}>
                <Bar w="60%" c="bg-petrol-700/30" />
                <div className="mt-2 h-3 w-4/5 rounded bg-petrol-700/70" />
              </div>
            ))}
          </div>
          <div className="mt-3 flex h-16 items-end gap-1.5">
            {[35, 55, 45, 70, 60, 85, 75, 95].map((h, i) => (
              <div key={i} className={`flex-1 rounded-t ${i % 3 === 2 ? "bg-apricot-400" : "bg-turquoise-500"}`} style={{ height: `${h}%` }} />
            ))}
          </div>
        </Window>
      );
      break;
    case "assistant":
      content = (
        <Window dark>
          <div className="flex flex-col gap-2">
            <div className="w-3/4 rounded-xl rounded-bl-sm bg-white/10 p-2">
              <Bar w="90%" c="bg-white/40" />
              <div className="mt-1.5"><Bar w="60%" c="bg-white/40" /></div>
            </div>
            <div className="ml-auto w-2/3 rounded-xl rounded-br-sm bg-turquoise-500 p-2">
              <Bar w="85%" c="bg-white/70" />
              <div className="mt-1.5"><Bar w="50%" c="bg-white/70" /></div>
            </div>
            <div className="flex gap-1.5">
              <span className="rounded-full bg-apricot-400 px-2 py-1 text-[0.6rem] font-extrabold text-petrol-900">Urgent</span>
              <span className="rounded-full bg-white/10 px-2 py-1 text-[0.6rem] font-bold text-turquoise-50">Support</span>
            </div>
          </div>
        </Window>
      );
      break;
    case "kanban":
      content = (
        <Window>
          <div className="grid h-full grid-cols-3 gap-2">
            {[3, 2, 2].map((n, col) => (
              <div key={col} className="rounded-lg bg-cream p-1.5">
                <Bar w="55%" c={col === 2 ? "bg-turquoise-500" : "bg-petrol-700/40"} />
                <div className="mt-2 space-y-1.5">
                  {Array.from({ length: n }).map((_, i) => (
                    <div key={i} className="rounded-md border border-petrol-700/10 bg-white p-1.5">
                      <Bar w="80%" />
                      <div className={`mt-1.5 h-1.5 w-1/3 rounded-full ${i === 0 && col === 1 ? "bg-apricot-400" : "bg-turquoise-200"}`} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Window>
      );
      break;
    case "catalog":
      content = (
        <Window>
          <div className="mb-2 flex gap-1">
            {["FR", "MG", "EN"].map((l, i) => (
              <span key={l} className={`rounded-full px-2 py-0.5 text-[0.6rem] font-extrabold ${i === 1 ? "bg-petrol-700 text-white" : "bg-turquoise-50 text-petrol-700"}`}>
                {l}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["bg-turquoise-200", "bg-apricot-100", "bg-turquoise-50", "bg-apricot-100", "bg-turquoise-50", "bg-turquoise-200"].map((c, i) => (
              <div key={i}>
                <div className={`aspect-[4/3] rounded-md ${c}`} />
                <div className="mt-1"><Bar w="70%" /></div>
              </div>
            ))}
          </div>
        </Window>
      );
      break;
    case "workflow":
      content = (
        <Window dark>
          <div className="flex h-full items-center justify-between gap-1">
            {["bg-turquoise-500", "bg-apricot-400", "bg-turquoise-200"].map((c, i) => (
              <div key={i} className="flex flex-1 items-center gap-1">
                <div className={`flex h-12 flex-1 flex-col justify-center gap-1.5 rounded-lg ${c} px-2`}>
                  <div className="h-1.5 w-4/5 rounded-full bg-petrol-900/40" />
                  <div className="h-1.5 w-1/2 rounded-full bg-petrol-900/40" />
                </div>
                {i < 2 ? <div className="h-0.5 w-3 shrink-0 bg-white/40" /> : null}
              </div>
            ))}
          </div>
        </Window>
      );
      break;
  }
  return (
    <div aria-hidden="true" className="h-full w-full">
      {content}
    </div>
  );
}
