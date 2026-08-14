import React from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { projects as defaultProjects } from "@/data/projects";

type Project = (typeof defaultProjects)[number];
type Overrides = Record<string, Partial<Project>>;

// ── API helpers ───────────────────────────────────────────────────────────────
async function apiFetch(path: string, opts?: RequestInit) {
  const res = await fetch(path, { credentials: "include", ...opts });
  return res.json();
}

// ── Sortable project row ──────────────────────────────────────────────────────
function SortableRow({ project, index }: { project: Project; index: number }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: project.id,
  });
  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.45 : 1,
        zIndex: isDragging ? 50 : "auto",
      }}
      className="flex items-center gap-4 p-4 rounded-xl border group"
      css-var=""
      data-dragging={isDragging}
    >
      {/* drag handle */}
      <button
        {...listeners}
        {...attributes}
        aria-label="Drag to reorder"
        className="touch-none cursor-grab active:cursor-grabbing flex flex-col gap-1 p-1 rounded opacity-35 hover:opacity-70 transition-opacity"
        style={{ color: "var(--admin-fg)" }}
      >
        {[0, 1, 2].map((r) => (
          <div key={r} className="flex gap-[3px]">
            {[0, 1].map((c) => (
              <div key={c} className="w-[3px] h-[3px] rounded-full bg-current" />
            ))}
          </div>
        ))}
      </button>

      <span
        className="font-mono text-xs w-5 text-center shrink-0"
        style={{ color: "var(--admin-faint)" }}
      >
        {index + 1}
      </span>

      {/* thumbnail */}
      <div
        className="w-12 h-8 rounded-md shrink-0 overflow-hidden"
        style={{ background: "var(--admin-surface)" }}
      >
        {project.heroImage && (
          <img src={project.heroImage} alt="" className="w-full h-full object-cover" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" style={{ color: "var(--admin-fg)" }}>
          {project.title}
        </p>
        <p className="text-xs truncate" style={{ color: "var(--admin-faint)" }}>
          {project.category} · {project.year}
        </p>
      </div>
    </div>
  );
}

// ── Content edit row ──────────────────────────────────────────────────────────
function ContentRow({
  project,
  override,
  onChange,
}: {
  project: Project;
  override: Partial<Project>;
  onChange: (id: string, field: string, val: string) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const fields: { key: keyof Project; label: string; multiline?: boolean }[] = [
    { key: "title", label: "Title" },
    { key: "description", label: "Description", multiline: true },
    { key: "impact", label: "Impact line" },
    { key: "category", label: "Category tag" },
    { key: "year", label: "Year" },
    { key: "heroImage", label: "Thumbnail path (e.g. /images/my-thumb.png)" },
  ];

  return (
    <div className="rounded-xl border overflow-hidden" style={{ borderColor: "var(--admin-border)" }}>
      <button
        className="w-full flex items-center justify-between px-4 py-3 text-left transition-colors hover:bg-white/5"
        onClick={() => setOpen((o) => !o)}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-6 rounded shrink-0 overflow-hidden"
            style={{ background: "var(--admin-surface)" }}
          >
            {project.heroImage && (
              <img src={project.heroImage} alt="" className="w-full h-full object-cover" />
            )}
          </div>
          <span className="text-sm font-medium" style={{ color: "var(--admin-fg)" }}>
            {override.title ?? project.title}
          </span>
        </div>
        <span style={{ color: "var(--admin-faint)", fontSize: 11 }}>{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div className="px-4 pb-4 flex flex-col gap-3 border-t" style={{ borderColor: "var(--admin-border)" }}>
          {fields.map(({ key, label, multiline }) => {
            const currentVal = (override[key] as string | undefined) ?? (project[key] as string) ?? "";
            return (
              <div key={key}>
                <label
                  className="block text-xs font-medium mb-1"
                  style={{ color: "var(--admin-faint)" }}
                >
                  {label}
                </label>
                {multiline ? (
                  <textarea
                    rows={3}
                    value={currentVal}
                    onChange={(e) => onChange(project.id, key, e.target.value)}
                    className="w-full px-3 py-2 rounded-lg text-sm resize-none outline-none"
                    style={{
                      background: "var(--admin-input-bg)",
                      border: "1px solid var(--admin-border)",
                      color: "var(--admin-fg)",
                    }}
                  />
                ) : (
                  <input
                    type="text"
                    value={currentVal}
                    onChange={(e) => onChange(project.id, key, e.target.value)}
                    className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                    style={{
                      background: "var(--admin-input-bg)",
                      border: "1px solid var(--admin-border)",
                      color: "var(--admin-fg)",
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Login screen ──────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (data.ok) {
        onLogin();
      } else {
        setError(data.message ?? "Login failed.");
      }
    } catch {
      setError("Could not reach the server. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6"
      style={{ background: "var(--admin-bg)" }}
    >
      <div
        className="w-full max-w-sm p-8 rounded-2xl border"
        style={{ background: "var(--admin-card)", borderColor: "var(--admin-border)" }}
      >
        <div className="mb-8 text-center">
          <div
            className="inline-flex items-center justify-center w-12 h-12 rounded-2xl mb-4"
            style={{ background: "hsl(var(--primary) / 0.12)" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary))" strokeWidth="1.8">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h1 className="text-xl font-semibold mb-1" style={{ color: "var(--admin-fg)" }}>
            Portfolio Admin
          </h1>
          <p className="text-sm" style={{ color: "var(--admin-faint)" }}>
            Enter your admin password to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            required
            className="w-full px-4 py-3 rounded-xl text-sm outline-none"
            style={{
              background: "var(--admin-input-bg)",
              border: "1px solid var(--admin-border)",
              color: "var(--admin-fg)",
            }}
          />
          {error && (
            <p className="text-xs px-1" style={{ color: "#f87171" }}>
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl text-sm font-semibold transition-opacity disabled:opacity-50"
            style={{ background: "hsl(var(--primary))", color: "white" }}
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="text-xs text-center mt-6" style={{ color: "var(--admin-faint)" }}>
          Set <code>ADMIN_PASSWORD</code> in Replit Secrets to configure your password.
        </p>
      </div>
    </div>
  );
}

// ── Admin panel ───────────────────────────────────────────────────────────────
function AdminPanel({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = React.useState<"reorder" | "content">("reorder");

  // Reorder state
  const [orderedProjects, setOrderedProjects] = React.useState<Project[]>([]);
  const [orderSaving, setOrderSaving] = React.useState(false);
  const [orderSaved, setOrderSaved] = React.useState(false);

  // Content override state
  const [overrides, setOverrides] = React.useState<Overrides>({});
  const [contentSaving, setContentSaving] = React.useState(false);
  const [contentSaved, setContentSaved] = React.useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  // Load saved order + overrides
  React.useEffect(() => {
    (async () => {
      try {
        const cfg = await apiFetch("/api/projects/config");
        const savedOrder: string[] | null = Array.isArray(cfg.order) ? cfg.order : null;
        const sorted = savedOrder
          ? [...defaultProjects].sort((a, b) => {
              const ai = savedOrder.indexOf(a.id);
              const bi = savedOrder.indexOf(b.id);
              if (ai === -1) return 1;
              if (bi === -1) return -1;
              return ai - bi;
            })
          : [...defaultProjects];
        setOrderedProjects(sorted);
        setOverrides((cfg.overrides as Overrides) ?? {});
      } catch {
        setOrderedProjects([...defaultProjects]);
      }
    })();
  }, []);

  function handleDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    setOrderedProjects((items) => {
      const from = items.findIndex((p) => p.id === active.id);
      const to = items.findIndex((p) => p.id === over.id);
      return arrayMove(items, from, to);
    });
    setOrderSaved(false);
  }

  async function saveOrder() {
    setOrderSaving(true);
    try {
      await apiFetch("/api/admin/project-order", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: orderedProjects.map((p) => p.id) }),
      });
      setOrderSaved(true);
    } finally {
      setOrderSaving(false);
    }
  }

  function handleOverrideChange(id: string, field: string, val: string) {
    setOverrides((prev) => ({
      ...prev,
      [id]: { ...(prev[id] ?? {}), [field]: val },
    }));
    setContentSaved(false);
  }

  async function saveContent() {
    setContentSaving(true);
    try {
      await apiFetch("/api/admin/overrides", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ overrides }),
      });
      setContentSaved(true);
    } finally {
      setContentSaving(false);
    }
  }

  async function handleLogout() {
    await apiFetch("/api/admin/logout", { method: "POST" });
    onLogout();
  }

  const tabs = [
    { id: "reorder" as const, label: "Reorder Projects" },
    { id: "content" as const, label: "Edit Content" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--admin-bg)" }}>
      {/* Top bar */}
      <div
        className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b"
        style={{
          background: "var(--admin-card)",
          borderColor: "var(--admin-border)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: "hsl(var(--primary) / 0.15)" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary))" strokeWidth="2">
              <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </div>
          <span className="text-sm font-semibold" style={{ color: "var(--admin-fg)" }}>
            Portfolio Admin
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium transition-opacity hover:opacity-60"
            style={{ color: "var(--admin-faint)" }}
          >
            View site ↗
          </a>
          <button
            onClick={handleLogout}
            className="text-xs font-medium px-3 py-1.5 rounded-lg transition-opacity hover:opacity-70"
            style={{ color: "var(--admin-faint)", background: "var(--admin-surface)" }}
          >
            Sign out
          </button>
        </div>
      </div>

      {/* Tab bar */}
      <div
        className="flex gap-1 px-6 py-3 border-b"
        style={{ borderColor: "var(--admin-border)", background: "var(--admin-card)" }}
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            style={{
              background: tab === t.id ? "hsl(var(--primary) / 0.12)" : "transparent",
              color: tab === t.id ? "hsl(var(--primary))" : "var(--admin-faint)",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-6 py-8">
        {tab === "reorder" && (
          <div>
            <div className="mb-6">
              <h2 className="text-base font-semibold mb-1" style={{ color: "var(--admin-fg)" }}>
                Drag to reorder
              </h2>
              <p className="text-sm" style={{ color: "var(--admin-faint)" }}>
                The order here is reflected immediately on the homepage and Work page after saving.
              </p>
            </div>

            {orderedProjects.length === 0 ? (
              <div className="text-center py-16" style={{ color: "var(--admin-faint)" }}>
                <div
                  className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-3"
                  style={{ borderColor: "hsl(var(--primary))", borderTopColor: "transparent" }}
                />
                Loading…
              </div>
            ) : (
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext
                  items={orderedProjects.map((p) => p.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="flex flex-col gap-2">
                    {orderedProjects.map((project, i) => (
                      <SortableRow key={project.id} project={project} index={i} />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            )}

            <div className="mt-6 flex items-center gap-3">
              <button
                onClick={saveOrder}
                disabled={orderSaving}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-opacity disabled:opacity-50"
                style={{ background: "hsl(var(--primary))", color: "white" }}
              >
                {orderSaving ? "Saving…" : "Save order"}
              </button>
              {orderSaved && (
                <span className="text-sm" style={{ color: "#4ade80" }}>
                  ✓ Saved — visitors will see the new order
                </span>
              )}
            </div>
          </div>
        )}

        {tab === "content" && (
          <div>
            <div className="mb-6">
              <h2 className="text-base font-semibold mb-1" style={{ color: "var(--admin-fg)" }}>
                Edit project cards
              </h2>
              <p className="text-sm" style={{ color: "var(--admin-faint)" }}>
                Changes here update the card titles, descriptions, and thumbnails on the homepage and Work page.
                Case study page prose is edited in code.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {orderedProjects.map((project) => (
                <ContentRow
                  key={project.id}
                  project={project}
                  override={overrides[project.id] ?? {}}
                  onChange={handleOverrideChange}
                />
              ))}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                onClick={saveContent}
                disabled={contentSaving}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-opacity disabled:opacity-50"
                style={{ background: "hsl(var(--primary))", color: "white" }}
              >
                {contentSaving ? "Saving…" : "Save changes"}
              </button>
              {contentSaved && (
                <span className="text-sm" style={{ color: "#4ade80" }}>
                  ✓ Saved — visitors see the updated content
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Root export ───────────────────────────────────────────────────────────────
export default function AdminPage() {
  const [authState, setAuthState] = React.useState<"loading" | "unauthed" | "authed">("loading");

  React.useEffect(() => {
    apiFetch("/api/admin/me")
      .then((d) => setAuthState(d.ok ? "authed" : "unauthed"))
      .catch(() => setAuthState("unauthed"));
  }, []);

  if (authState === "loading") {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "var(--admin-bg)" }}
      >
        <div
          className="w-7 h-7 border-2 border-t-transparent rounded-full animate-spin"
          style={{ borderColor: "hsl(var(--primary))", borderTopColor: "transparent" }}
        />
      </div>
    );
  }

  if (authState === "unauthed") {
    return <LoginScreen onLogin={() => setAuthState("authed")} />;
  }

  return <AdminPanel onLogout={() => setAuthState("unauthed")} />;
}
