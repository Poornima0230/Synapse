"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { Report } from "@/lib/types";

type Staff = {
  id: number;
  name: string;
  role: string;
};

export default function Cases() {
  const [rows, setRows] = useState<Report[]>([]);
  const [staff, setStaff] = useState<Staff[]>([]);
  const [err, setErr] = useState("");

  async function load() {
    try {
      setErr("");

      const reports = await api<Report[]>("/reports");
      const users = await api<Staff[]>("/users");

      setRows(reports);
      setStaff(users);
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Failed to load cases.");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function transfer(id: number) {
    if (staff.length === 0) {
      setErr(
        "No staff members are available. Check your login role and staff list.",
      );
      return;
    }

    const target = prompt(
      "Enter the staff user ID to assign this case to:\n\n" +
        staff.map((s) => `${s.id}: ${s.name} (${s.role})`).join("\n"),
    );

    if (!target) return;

    const staffId = Number(target);

    if (!Number.isInteger(staffId) || !staff.some((s) => s.id === staffId)) {
      setErr("Please enter a valid staff ID from the list.");
      return;
    }

    try {
      setErr("");

      await api(`/cases/${id}/transfer`, {
        method: "POST",
        body: JSON.stringify({
          assigned_to: staffId,
          reason: "Helpdesk case handover",
        }),
      });

      await load();
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Transfer failed.");
    }
  }

  async function reunite(id: number) {
    const note = prompt(
      "Confirm that the in-person guardian and identity checks were completed. Enter verification notes:",
    );

    if (!note || note.trim().length < 5) return;

    try {
      setErr("");

      await api(`/cases/${id}/reunite`, {
        method: "POST",
        body: JSON.stringify({
          verification_note: note,
        }),
      });

      await load();
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Reunification failed.");
    }
  }

  return (
    <>
      <div className="mb-7">
        <p className="text-xs uppercase tracking-widest text-teal font-bold">
          Case coordination
        </p>

        <h1 className="text-3xl font-bold mt-2">Open cases</h1>

        <p className="muted mt-2">
          Track reports, transfer responsibility and record approved
          reunifications.
        </p>
      </div>

      {err && <p className="text-red-600 mb-4">{err}</p>}

      <div className="panel tablewrap">
        <table className="table">
          <thead>
            <tr>
              <th>Case</th>
              <th>Type</th>
              <th>Age</th>
              <th>Area</th>
              <th>Description</th>
              <th>Status</th>
              <th>Assigned Staff</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r) => {
              const assignedStaff = staff.find(
                (s) =>
                  s.id === (r as Report & { assigned_to?: number }).assigned_to,
              );

              return (
                <tr key={r.id}>
                  <td>
                    #{r.id} · {r.name}
                  </td>

                  <td className="capitalize">{r.type}</td>

                  <td>{r.age || "—"}</td>

                  <td>{r.area || "—"}</td>

                  <td>
                    {r.clothing} {r.description}
                  </td>

                  <td>
                    <span className="tag">{r.status}</span>
                  </td>

                  <td>
                    {assignedStaff ? (
                      <div>
                        <p className="font-semibold">{assignedStaff.name}</p>
                        <p className="muted text-xs capitalize">
                          {assignedStaff.role}
                        </p>
                      </div>
                    ) : (
                      <span className="muted">Unassigned</span>
                    )}
                  </td>

                  <td>
                    <div className="flex gap-2">
                      <button
                        className="btn secondary text-xs"
                        onClick={() => transfer(r.id)}
                      >
                        Transfer
                      </button>

                      <button
                        className="btn text-xs"
                        onClick={() => reunite(r.id)}
                        disabled={r.status === "reunited"}
                      >
                        Reunited
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {rows.length === 0 && (
              <tr>
                <td colSpan={8} className="muted">
                  No cases reported yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="muted text-xs mt-3">
        Transfer and reunification controls are restricted by the API to
        admin/supervisor roles. Reunification requires a supervisor-verified
        match.
      </p>
    </>
  );
}
