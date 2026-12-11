"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { queueReport, removeQueued, pendingReports } from "@/lib/offline";
import { BrowserQRCodeReader } from "@zxing/browser";
export default function Volunteer() {
  const [type, setType] = useState("missing"),
    [form, setForm] = useState({
      qr_token: "",
      subject_name: "",
      age_estimate: "",
      description: "",
      clothing: "",
      area: "",
    }),
    [message, setMessage] = useState(""),
    [scan, setScan] = useState(false),
    [queued, setQueued] = useState(0);

async function send(e: React.FormEvent) {
  e.preventDefault();
  setMessage("");

  if (!form.subject_name.trim() && !form.qr_token.trim()) {
    setMessage("Enter a person's name or scan their QR token.");
    return;
  }

  const payload = {
    ...form,
    subject_name: form.subject_name.trim(),
    age_estimate: Number(form.age_estimate || 0),
    report_type: type,
    client_ref: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    reported_at: new Date().toISOString(),
  };

  try {
    const result = await api("/reports", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    setMessage(
      result.duplicate
        ? "This report was already submitted."
        : `SUCCESS! ${type.toUpperCase()} report filed. Report ID: ${result.id}`,
    );

    setForm({
      qr_token: "",
      subject_name: "",
      age_estimate: "",
      description: "",
      clothing: "",
      area: "",
    });
  } catch (error: any) {
    // Queue only genuine network failures.
    if (error instanceof TypeError) {
      try {
        await queueReport(payload);
        setQueued((await pendingReports()).length);
        setMessage("Network unavailable. Report saved in the offline queue.");
      } catch {
        setMessage("Could not save the report offline either.");
      }
    } else {
      setMessage(`SERVER REJECTED REPORT: ${error.message || "Unknown error"}`);
      console.error("Report submission failed:", error);
    }
  }
}

  async function sync() {
    const items = await pendingReports();
    let count = 0;
    for (const item of items) {
      try {
        await api("/reports", { method: "POST", body: JSON.stringify(item) });
        await removeQueued(item.client_ref);
        count++;
      } catch {
        break;
      }
    }
    setQueued((await pendingReports()).length);
    setMessage(
      `${count} queued report(s) synchronized. ${items.length - count} remaining.`,
    );
  }
  async function startScan() {
    setScan(true);
    try {
      const reader = new BrowserQRCodeReader();
      const devices = await BrowserQRCodeReader.listVideoInputDevices();
      if (!devices.length) throw Error("No camera found");
      const result = await reader.decodeOnceFromVideoDevice(
        devices[0].deviceId,
        "qr-video",
      );
      setForm((f) => ({ ...f, qr_token: result.getText() }));
      setMessage("QR scanned. Confirm the report details before submitting.");
    } catch (e: any) {
      setMessage(
        e.message || "Camera unavailable. You can enter the QR token manually.",
      );
    } finally {
      setScan(false);
    }
  }
  return (
    <>
      <div className="mb-7">
        <p className="text-xs uppercase tracking-widest text-teal font-bold">
          Mobile field workspace
        </p>
        <h1 className="text-3xl font-bold mt-2">Volunteer report</h1>
        <p className="muted mt-2">
          Capture observations quickly. Supervisors handle identity
          verification.
        </p>
      </div>
      <div className="panel max-w-3xl">
     <div className="flex gap-2 mb-6">
  <button
    type="button"
    onClick={() => setType("missing")}
    className={`btn ${type === "missing" ? "" : "secondary"}`}
    aria-pressed={type === "missing"}
  >
    Missing person
  </button>

  <button
    type="button"
    onClick={() => setType("found")}
    className={`btn ${type === "found" ? "" : "secondary"}`}
    aria-pressed={type === "found"}
  >
    Found person
  </button>
</div>
          <button
            onClick={() => setType("missing")}
            className={`btn ${type === "missing" ? "" : "secondary"}`}
          >
            Missing person
          </button>
          <button
            onClick={() => setType("found")}
            className={`btn ${type === "found" ? "" : "secondary"}`}
          >
            Found person
          </button>
        </div>
        <form onSubmit={send} className="space-y-4">
          <div className="flex flex-wrap gap-3 items-end">
            <label className="label flex-1 min-w-[220px]">
              QR token (optional)
              <input
                className="field"
                value={form.qr_token}
                onChange={(e) => setForm({ ...form, qr_token: e.target.value })}
                placeholder="Scan or enter opaque QR token"
              />
            </label>
            <button type="button" className="btn secondary" onClick={startScan}>
              Scan QR
            </button>
          </div>
          {scan && (
            <video id="qr-video" className="w-full max-w-sm rounded-xl" />
          )}
          <div className="grid2">
            <label className="label">
              Name / identifying name
              <input
                className="field"
                value={form.subject_name}
                onChange={(e) =>
                  setForm({ ...form, subject_name: e.target.value })
                }
              />
            </label>
            <label className="label">
              Estimated age
              <input
                className="field"
                type="number"
                value={form.age_estimate}
                onChange={(e) =>
                  setForm({ ...form, age_estimate: e.target.value })
                }
              />
            </label>
          </div>
          <label className="label">
            Clothing / visible description
            <input
              className="field"
              value={form.clothing}
              onChange={(e) => setForm({ ...form, clothing: e.target.value })}
              placeholder="e.g. yellow shirt, blue trousers"
            />
          </label>
          <label className="label">
            Additional observations
            <textarea
              className="field"
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </label>
          <label className="label">
            Last seen / found area
            <input
              className="field"
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
              placeholder="e.g. Ghat 12, north help point"
            />
          </label>
          <button className="btn w-full">Submit {type} report</button>
        </form>
        {message && (
          <p className="mt-4 text-sm text-teal font-semibold">{message}</p>
        )}
        <div className="mt-6 border-t pt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm muted">Offline queue: {queued} report(s)</p>
          <button className="btn secondary" onClick={sync}>
            Sync queued reports
          </button>
        </div>
      {/* </div> */}
    </>
  );
}
