import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { categories, formatPrice, tools, type Category, type Tool } from "@/data/tools";
import { ToolMark } from "@/components/ToolMark";

export const Route = createFileRoute("/")({ component: Home });

const FAV_KEY = "idda-favs";

function Home() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<(typeof categories)[number]>("الكل");
  const [active, setActive] = useState<Tool | null>(tools[0]);
  const [favs, setFavs] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [onlyFav, setOnlyFav] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      if (raw) setFavs(JSON.parse(raw) as string[]);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify(favs));
  }, [favs]);

  const list = useMemo(() => {
    const q = query.trim();
    return tools.filter((t) => {
      if (cat !== "الكل" && t.category !== cat) return false;
      if (onlyFav && !favs.includes(t.id)) return false;
      if (!q) return true;
      return (t.name + t.tagline + t.use + t.category).includes(q);
    });
  }, [query, cat, onlyFav, favs]);

  function toggleFav(id: string) {
    setFavs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function toggleCompare(id: string) {
    setCompare((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  }

  const pair = compare
    .map((id) => tools.find((t) => t.id === id))
    .filter((t): t is Tool => Boolean(t));

  return (
    <div className="min-h-screen bg-bg text-ink">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-steel text-lg font-bold text-primary-ink">
              ع
            </span>
            <div>
              <p className="text-lg font-bold leading-none">عِدّة</p>
              <p className="mt-1 text-sm text-muted">كتالوج الأدوات الكهربائية</p>
            </div>
          </div>
          <label className="ms-auto min-w-56 flex-1">
            <span className="sr-only">بحث</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث: مثقاب، منشار، خرسانة…"
              className="h-12 w-full rounded-xl border border-line bg-bg px-4 text-base outline-none ring-primary focus:ring-2"
            />
          </label>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[1fr_22rem]">
        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-primary">ورشة العرض</p>
              <h1 className="mt-1 text-3xl font-bold tracking-tight">مثاقب وما يجاورها</h1>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              اختر الأداة حسب العمل: ثقب، قطع، صنفرة، أو هدم. الأسعار إرشادية للعرض فقط.
            </p>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={
                  cat === c
                    ? "h-11 rounded-full bg-steel px-4 text-sm font-semibold text-primary-ink"
                    : "h-11 rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink"
                }
              >
                {c}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setOnlyFav((v) => !v)}
              className={
                onlyFav
                  ? "h-11 rounded-full bg-primary px-4 text-sm font-semibold text-primary-ink"
                  : "h-11 rounded-full border border-line bg-surface px-4 text-sm font-medium"
              }
            >
              المحفوظة ({favs.length})
            </button>
          </div>

          {list.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-line bg-surface p-8 text-center text-muted">
              لا توجد أداة تطابق البحث. جرّب فئة أخرى أو امسح كلمة البحث.
            </p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {list.map((tool) => {
                const selected = active?.id === tool.id;
                return (
                  <li key={tool.id}>
                    <article
                      className={
                        selected
                          ? "flex h-full flex-col rounded-2xl border-2 border-primary bg-surface p-3"
                          : "flex h-full flex-col rounded-2xl border border-line bg-surface p-3"
                      }
                    >
                      <button
                        type="button"
                        onClick={() => setActive(tool)}
                        className="text-start"
                      >
                        <div className="mb-3 h-36 overflow-hidden rounded-xl">
                          <ToolMark kind={tool.mark} />
                        </div>
                        <p className="text-xs font-semibold text-primary">{tool.category}</p>
                        <h2 className="mt-1 text-lg font-bold leading-snug">{tool.name}</h2>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{tool.tagline}</p>
                      </button>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                        <p className="font-semibold">{formatPrice(tool.price)}</p>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => toggleCompare(tool.id)}
                            className={
                              compare.includes(tool.id)
                                ? "h-11 rounded-xl bg-steel px-3 text-sm text-primary-ink"
                                : "h-11 rounded-xl border border-line px-3 text-sm"
                            }
                          >
                            قارن
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleFav(tool.id)}
                            className="h-11 rounded-xl border border-line px-3 text-sm"
                            aria-pressed={favs.includes(tool.id)}
                          >
                            {favs.includes(tool.id) ? "محفوظ" : "احفظ"}
                          </button>
                        </div>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          )}

          {pair.length === 2 && (
            <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface">
              <table className="w-full min-w-[28rem] text-sm">
                <caption className="px-4 py-3 text-start text-base font-bold">مقارنة سريعة</caption>
                <thead>
                  <tr className="border-t border-line text-muted">
                    <th className="px-4 py-2 text-start font-medium">البند</th>
                    <th className="px-4 py-2 text-start font-medium">{pair[0].name}</th>
                    <th className="px-4 py-2 text-start font-medium">{pair[1].name}</th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      ["الفئة", pair[0].category, pair[1].category],
                      ["السعر", formatPrice(pair[0].price), formatPrice(pair[1].price)],
                      ["القدرة", pair[0].power, pair[1].power],
                      ["التغذية", pair[0].voltage, pair[1].voltage],
                      ["الوزن", pair[0].weight, pair[1].weight],
                      ["الاستخدام", pair[0].use, pair[1].use],
                    ] as const
                  ).map((row) => (
                    <tr key={row[0]} className="border-t border-line">
                      <th className="px-4 py-2 text-start font-medium text-muted">{row[0]}</th>
                      <td className="px-4 py-2">{row[1]}</td>
                      <td className="px-4 py-2">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <aside className="lg:sticky lg:top-4 lg:self-start">
          {active ? <Detail tool={active} saved={favs.includes(active.id)} onSave={() => toggleFav(active.id)} onCompare={() => toggleCompare(active.id)} compared={compare.includes(active.id)} /> : null}
        </aside>
      </main>
    </div>
  );
}

function Detail({
  tool,
  saved,
  compared,
  onSave,
  onCompare,
}: {
  tool: Tool;
  saved: boolean;
  compared: boolean;
  onSave: () => void;
  onCompare: () => void;
}) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4">
      <div className="h-44 overflow-hidden rounded-xl">
        <ToolMark kind={tool.mark} />
      </div>
      <p className="mt-4 text-xs font-semibold text-primary">{tool.category}</p>
      <h2 className="mt-1 text-2xl font-bold">{tool.name}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{tool.tagline}</p>
      <p className="mt-3 text-xl font-bold">{formatPrice(tool.price)}</p>
      <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <Spec k="القدرة" v={tool.power} />
        <Spec k="التغذية" v={tool.voltage} />
        <Spec k="الوزن" v={tool.weight} />
        <Spec k="العمل" v={tool.use} />
      </dl>
      <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
        {tool.specs.map((s) => (
          <li key={s.label} className="flex justify-between gap-3">
            <span className="text-muted">{s.label}</span>
            <span className="font-medium">{s.value}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onSave}
          className="h-12 rounded-xl bg-primary font-semibold text-primary-ink"
        >
          {saved ? "أزل من المحفوظ" : "احفظ للأدوات"}
        </button>
        <button
          type="button"
          onClick={onCompare}
          className="h-12 rounded-xl border border-line font-semibold"
        >
          {compared ? "أزل المقارنة" : "أضف للمقارنة"}
        </button>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        اختر أداتين بزر «قارن» ليظهر جدول الفروق تحت الشبكة.
      </p>
    </div>
  );
}

function Spec({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-xl bg-panel p-3">
      <dt className="text-xs text-muted">{k}</dt>
      <dd className="mt-1 font-semibold leading-snug">{v}</dd>
    </div>
  );
}

// silence unused type in case of tree-shaking checks
export type { Category };
