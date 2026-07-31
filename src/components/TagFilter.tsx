import { useState } from "react";

interface Post {
    id: string;
    title: string;
    description: string;
    date: string;
    tags: string[];
}

interface Props {
    posts: Post[];
    allTags: string[];
}

export default function TagFilter({ posts, allTags }: Props) {
    const [active, setActive] = useState("all");
    const filtered =
        active === "all" ? posts : posts.filter((p) => p.tags.includes(active));

    return (
        <div className="flex flex-col gap-8">
            {/* tag buttons */}
            <div className="flex flex-wrap gap-2">
                {["all", ...allTags].map((tag) => (
                    <button
                        key={tag}
                        onClick={() => setActive(tag)}
                        className={`hover:cursor-pointer font-mono text-xs rounded-full px-2 py-0.5 border transition-opacity duration-200 ${
                            active === tag
                                ? "text-accent border-accent/40 opacity-100"
                                : "text-muted border-border opacity-60 hover:opacity-100"
                        }`}
                    >
                        #{tag}
                    </button>
                ))}
            </div>

            {/* table */}
            <table className="w-full border-collapse">
                <tbody>
                    {filtered.map((post) => (
                        <tr
                            key={post.id}
                            className="group cursor-pointer"
                            style={{
                                borderBottom:
                                    "1px solid rgba(124, 124, 120, 0.4)",
                            }}
                            onClick={() =>
                                (window.location.href = `/blog/${post.id}`)
                            }
                        >
                            <td className="py-4 pr-8">
                                <span className="text-base text-foreground group-hover:text-accent transition-colors duration-200">
                                    {post.title}
                                </span>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {post.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="font-mono text-xs text-accent border border-accent/40 rounded-full px-2 py-0.5"
                                        >
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </td>
                            <td className="py-4 font-mono text-xs text-muted text-right whitespace-nowrap align-top">
                                {post.date}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
