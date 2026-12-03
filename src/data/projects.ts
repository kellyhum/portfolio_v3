export type Project = {
    name: string;
    description: string;
    year: string;
    stack: string;
    href?: string;
};

export const projects: Project[] = [
    {
        name: "margin",
        description: "a bookmarks reading queue",
        year: "2026",
        stack: "go, typescript",
        href: "https://github.com/kellyhum/margin",
    },
    {
        name: "conduit",
        description: "p2p cli file transfer tool",
        year: "2026",
        stack: "go, python (fastapi), sqlite",
        href: "https://github.com/kellyhum/conduit",
    },
    {
        name: "advent of code 2026",
        description: "learning how to use rust",
        year: "2026",
        stack: "rust",
        href: "https://github.com/kellyhum/advent-of-code-26",
    },
    {
        name: "sentence streak",
        description: "language learning game",
        year: "2025",
        stack: "typescript",
        href: "https://github.com/kellyhum/sentence-streak",
    },
    {
        name: "index",
        description: "cliché, but this portfolio site",
        year: "2026",
        stack: "astro (typescript)",
        href: "#",
    },
];
