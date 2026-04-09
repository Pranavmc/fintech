import { useEffect, useState } from "react";
import { api, setAuthSession } from "../lib/api";
import { useAuth } from "../state/AuthContext";

export const ProfilePage = () => {
  const { user, logout, setUser } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", avatarUrl: "" });
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/users/me").then((res) => {
      setForm(res.data);
      setUser(res.data);
    });
  }, [setUser]);

  const onSubmit = async (event) => {
    event.preventDefault();
    const data = new FormData();
    data.append("name", form.name);
    if (file) data.append("avatar", file);
    const res = await api.put("/users/me", data, { headers: { "Content-Type": "multipart/form-data" } });
    setForm(res.data);
    setUser(res.data);
    setAuthSession({ accessToken: localStorage.getItem("accessToken"), csrfToken: localStorage.getItem("csrfToken") });
    setMessage("Profile updated");
  };

  if (!user) return null;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-200/70">Identity</p>
        <h2 className="mt-2 text-3xl font-semibold text-white">Profile & Security</h2>
      </div>

      <form onSubmit={onSubmit} className="glass-card rounded-3xl p-6 space-y-4 fade-in">
        <div className="flex flex-wrap items-center gap-4">
          {form.avatarUrl ? (
            <img src={form.avatarUrl} alt="avatar" className="h-16 w-16 rounded-full border border-white/20 object-cover" />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white/60">
              {form.name?.[0]?.toUpperCase() ?? "U"}
            </div>
          )}
          <div>
            <p className="text-sm text-slate-300">{form.email}</p>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/80">{user.role}</p>
          </div>
        </div>

        <label className="block text-sm text-slate-200">
          <span className="mb-2 block">Full name</span>
          <input
            className="w-full rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-white"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            required
          />
        </label>

        <label className="block text-sm text-slate-200">
          <span className="mb-2 block">Profile photo</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="w-full rounded-2xl border border-dashed border-cyan-300/25 bg-cyan-300/5 px-4 py-3 text-cyan-100"
          />
        </label>

        {message ? <p className="text-sm text-emerald-300">{message}</p> : null}

        <div className="flex gap-3">
          <button type="submit" className="btn-primary rounded-2xl px-5 py-3 font-semibold">
            Save profile
          </button>
          <button
            type="button"
            onClick={logout}
            className="rounded-2xl border border-rose-300/40 bg-rose-300/10 px-5 py-3 text-rose-100"
          >
            Sign out
          </button>
        </div>
      </form>
    </div>
  );
};
