import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type PostItem = { title: string; href: string; tag?: string };

type Props = {
    posts: PostItem[];
    email: string;
    repo?: string;
};

type Item = {
    id: string;
    group: string;
    label: string;
    hint?: string;
    key?: string;
    run: () => void;
};

const SHORTCUTS: [string, string][] = [
    ["i", "intro"],
    ["w", "writing"],
    ["p", "projects"],
    ["h", "home"],
    ["/", "search"],
    ["?", "this list"],
    ["j k", "move through posts"],
    ["← →", "previous / next post"],
    ["esc", "back to all posts"],
];

const isTyping = (el: EventTarget | null) =>
    el instanceof HTMLElement &&
    (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

const go = (href: string) => {
    window.location.href = href;
};

export default function CommandPalette({ posts, email, repo }: Props) {
    const [open, setOpen] = useState(false);
    const [help, setHelp] = useState(false);
    const [q, setQ] = useState("");
    const [sel, setSel] = useState(0);
    const [copied, setCopied] = useState(false);
    const input = useRef<HTMLInputElement>(null);
    const lastFocus = useRef<Element | null>(null);

    const show = useCallback((asHelp = false) => {
        lastFocus.current = document.activeElement;
        setHelp(asHelp);
        setQ("");
        setSel(0);
        setOpen(true);
    }, []);

    const hide = useCallback(() => {
        setOpen(false);
        if (lastFocus.current instanceof HTMLElement) lastFocus.current.focus();
    }, []);

    const items = useMemo<Item[]>(() => {
        const ql = q.trim().toLowerCase();
        const all: Item[] = [
            {
                id: "home",
                group: "go to",
                label: "home",
                key: "h",
                run: () => go("/"),
            },
            {
                id: "intro",
                group: "go to",
                label: "intro",
                key: "i",
                run: () => go("/#intro"),
            },
            {
                id: "writing",
                group: "go to",
                label: "writing",
                key: "w",
                run: () => go("/blog/"),
            },
            {
                id: "projects",
                group: "go to",
                label: "projects",
                key: "p",
                run: () => go("/#projects"),
            },
            ...(ql ? posts : posts.slice(0, 5)).map((p) => ({
                id: p.href,
                group: "posts",
                label: p.title,
                hint: p.tag,
                key: "↵",
                run: () => go(p.href),
            })),
            {
                id: "email",
                group: "actions",
                label: copied ? "copied!" : "copy email",
                hint: email,
                run: () => {
                    navigator.clipboard?.writeText(email).then(() => {
                        setCopied(true);
                        setTimeout(() => {
                            setCopied(false);
                            hide();
                        }, 900);
                    });
                },
            },
            {
                id: "rss",
                group: "actions",
                label: "rss feed",
                hint: "/rss.xml",
                run: () => go("/rss.xml"),
            },
            ...(repo
                ? [
                      {
                          id: "src",
                          group: "actions",
                          label: "view source",
                          hint: "github",
                          run: () => window.open(repo, "_blank"),
                      },
                  ]
                : []),
        ];
        if (!ql) return all;
        return all.filter((i) =>
            `${i.label} ${i.group} ${i.hint ?? ""}`.toLowerCase().includes(ql),
        );
    }, [q, posts, email, repo, copied, hide]);

    useEffect(() => setSel(0), [q]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            const mod = e.metaKey || e.ctrlKey;

            if (open) {
                if (e.key === "Escape") {
                    e.preventDefault();
                    return hide();
                }
                if (help) return;
                if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setSel((s) => Math.min(items.length - 1, s + 1));
                } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setSel((s) => Math.max(0, s - 1));
                } else if (e.key === "Enter") {
                    e.preventDefault();
                    items[sel]?.run();
                }
                return;
            }

            if (mod && e.key.toLowerCase() === "k") {
                e.preventDefault();
                return show();
            }
            if (isTyping(e.target) || mod || e.altKey) return;
            if (e.key === "/") {
                e.preventDefault();
                const local = document.querySelector<HTMLInputElement>(
                    "[data-search-input]",
                );
                return local ? local.focus() : show();
            }
            if (e.key === "?") {
                e.preventDefault();
                return show(true);
            }
            const target = document.querySelector<HTMLElement>(
                `[data-hotkey="${CSS.escape(e.key)}"]`,
            );
            if (target) {
                e.preventDefault();
                target.click();
            }
        };
        const onOpen = (e: Event) => show((e as CustomEvent).detail === "help");
        window.addEventListener("keydown", onKey);
        window.addEventListener("palette:open", onOpen);
        return () => {
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("palette:open", onOpen);
        };
    }, [open, help, items, sel, show, hide]);

    useEffect(() => {
        if (open && !help) input.current?.focus();
    }, [open, help]);

    useEffect(() => {
        document
            .getElementById(`pal-${sel}`)
            ?.scrollIntoView({ block: "nearest" });
    }, [sel]);

    if (!open) return <div hidden />;

    let lastGroup = "";
    return (
        <div
            className="fixed inset-0 z-50 flex items-start justify-center bg-ink/20 px-4 pt-[14vh]"
            onMouseDown={hide}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label={help ? "Keyboard shortcuts" : "Command palette"}
                className="flex max-h-[70vh] w-full max-w-140 flex-col overflow-hidden rounded-md border border-key bg-paper-raised shadow-[0_2px_6px_rgba(21,21,21,.05),0_24px_48px_-16px_rgba(21,21,21,.22)]"
                onMouseDown={(e) => e.stopPropagation()}
            >
                {help ? (
                    <>
                        <div className="flex h-13 items-center justify-between border-b border-dotted border-rule px-4 font-mono text-sm">
                            <span>shortcuts</span>
                            <span className="kbd">esc</span>
                        </div>
                        <ul className="py-2">
                            {SHORTCUTS.map(([k, label]) => (
                                <li
                                    key={k}
                                    className="flex h-9 items-center justify-between px-4 text-[15px]"
                                >
                                    <span>{label}</span>
                                    <span className="flex gap-1">
                                        {k.split(" ").map((part) => (
                                            <span key={part} className="kbd">
                                                {part}
                                            </span>
                                        ))}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </>
                ) : (
                    <>
                        <label className="flex h-13 shrink-0 items-center gap-3 border-b border-dotted border-rule px-4 font-mono text-sm">
                            <span className="text-accent">›</span>
                            <input
                                ref={input}
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                placeholder="go to, search posts, run…"
                                aria-label="Type a command or search"
                                aria-activedescendant={
                                    items[sel] ? `pal-${sel}` : undefined
                                }
                                className="min-w-0 flex-1 border-0 bg-transparent text-ink outline-none placeholder:text-muted"
                            />
                            <span className="kbd">esc</span>
                        </label>
                        <div role="listbox" className="overflow-y-auto py-1.5">
                            {items.length === 0 && (
                                <p className="px-4 py-5 font-mono text-xs text-muted">
                                    nothing for “{q}”
                                </p>
                            )}
                            {items.map((it, i) => {
                                const header =
                                    it.group !== lastGroup ? it.group : null;
                                lastGroup = it.group;
                                return (
                                    <div key={it.id}>
                                        {header && (
                                            <div className="px-4 pb-1 pt-2.5 font-mono text-[11px] text-muted">
                                                {header}
                                            </div>
                                        )}
                                        <button
                                            id={`pal-${i}`}
                                            role="option"
                                            aria-selected={i === sel}
                                            type="button"
                                            onMouseMove={() => setSel(i)}
                                            onClick={() => it.run()}
                                            className={`flex h-9.5 w-full items-center gap-3 px-4 text-left ${
                                                i === sel
                                                    ? "bg-hover text-accent"
                                                    : "text-ink"
                                            }`}
                                        >
                                            <span className="flex-1 truncate text-[15px]">
                                                {it.label}
                                            </span>
                                            {it.hint && (
                                                <span className="font-mono text-xs text-muted">
                                                    {it.hint}
                                                </span>
                                            )}
                                            {it.key && (
                                                <span className="kbd">
                                                    {it.key}
                                                </span>
                                            )}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}
                <div className="flex h-9.5 shrink-0 items-center gap-4.5 border-t border-dotted border-rule px-4 font-mono text-[11px] text-muted">
                    {help ? (
                        <span>
                            press <span className="kbd">/</span> to search
                        </span>
                    ) : (
                        <>
                            <span className="flex items-center gap-1.5">
                                <span className="kbd">↑</span>
                                <span className="kbd">↓</span>move
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="kbd">↵</span>open
                            </span>
                        </>
                    )}
                    <span className="ml-auto">~/index</span>
                </div>
            </div>
        </div>
    );
}
