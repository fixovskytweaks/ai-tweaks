import { createFileRoute } from "@tanstack/react-router";
import { invoke } from "@tauri-apps/api/core";
import { useState } from "react";
import { Card, Page } from "@/components/fx";

export const Route = createFileRoute("/fortnite")({ component: Fortnite });

function Fortnite() {
  const [fps, setFps] = useState(144);
  const [message, setMessage] = useState("");
  const run = (cmd: string, args?: { fps: number }) =>
    invoke<string>(cmd, args).then(setMessage).catch((e) => setMessage(String(e)));
  const button = "rounded-md border px-4 py-2 text-sm font-medium hover:border-line-strong";

  return (
    <Page title="Fortnite" summary="Sets shadows, effects and post processing to low and caps your frame rate. Results depend on your PC. Close Fortnite first.">
      <Card title="Graphics settings">
        <label className="flex items-center gap-3 text-sm">
          FPS cap
          <select value={fps} onChange={(e) => setFps(Number(e.target.value))} className="rounded-md border bg-raised px-3 py-2">
            {[60, 120, 144, 165, 240, 360].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
        <p className="mt-3 text-sm text-muted-foreground">Pick a number your PC can hold steadily. A backup of your settings is saved first.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button className={`${button} border-primary`} onClick={() => run("apply_fortnite", { fps })}>Apply settings</button>
          <button className={button} onClick={() => run("restore_fortnite")}>Restore my settings</button>
        </div>
        <p role="status" className="mt-4 text-sm">{message}</p>
      </Card>
    </Page>
  );
}
