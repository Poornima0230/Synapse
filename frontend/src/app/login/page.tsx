"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
export default function Login() {
  const [email, setEmail] = useState("admin@reunite.local"),
    [password, setPassword] = useState("ReuniteDemo123!"),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const router = useRouter();
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const r = await fetch(API + "/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const d = await r.json();
      if (!r.ok) throw Error(d.detail);
      localStorage.setItem("reunite_token", d.access_token);
      localStorage.setItem("reunite_user", JSON.stringify(d.user));
      router.push("/dashboard");
    } catch (x: any) {
      setError(x.message || "Could not sign in");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <section className="bg-[#123c39] text-white p-10 md:p-16 flex flex-col justify-between">
        <div>
          <div className="text-2xl font-black tracking-[.2em]">REUNITE</div>
          <div className="mt-24 max-w-lg">
            <p className="text-emerald-200 uppercase tracking-[.2em] text-xs font-bold">
              One coordinated response
            </p>
            <h1 className="text-5xl font-bold leading-tight mt-4">
              Every safe reunion starts with a connected team.
            </h1>
            <p className="text-emerald-50/70 mt-6 text-lg">
              A shared workspace for registration, field reports, case
              coordination and human-verified reunification.
            </p>
          </div>
        </div>
        <p className="text-emerald-100/50 text-sm">
          REUNITE · Event safeguarding coordination
        </p>
      </section>
      <section className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-md">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-teal flex items-center justify-center">
            <ShieldCheck size={30} />
          </div>
          <h2 className="text-3xl font-bold mt-7">Sign in</h2>
          <p className="muted mt-2 mb-8">Use your authorized event account.</p>
          <label className="label">
            Email
            <input
              className="field"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label className="label block mt-5">
            Password
            <input
              className="field"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          {error && <p className="text-red-600 text-sm mt-4">{error}</p>}
          <button className="btn w-full mt-7" disabled={busy}>
            {busy ? "Signing in…" : "Continue securely"}
          </button>
          <div className="mt-7 p-4 rounded-xl bg-[#eef4f1] text-sm">
            <b>Demo access</b>
            <p className="mt-2">Admin / Supervisor / Volunteer</p>
            <p className="text-slate-500">Password: ReuniteDemo123!</p>
            <div className="flex gap-2 mt-3 flex-wrap">
              {["admin", "volunteer", "supervisor"].map((r) => (
                <button
                  type="button"
                  key={r}
                  className="btn secondary text-xs"
                  onClick={() => setEmail(r + "@reunite.local")}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}
