export const intro: string[] = [
    "4th year CS student @ UBC. i like tinkering with software projects (go, rust, typescript) and learning anything security-related (rev, forensics, bug bounties)",
    "most weekends you'll find me reverse engineering a binary for a CTF, but otherwise i'll be reading, playing board games, or going on walks in nature :)",
];

export type Org = {
    name: string;
    url: string;
    logo?: string;
};

export type Role = {
    role: string;
    joiner?: string;
    org?: Org;
    date: string;
    detail?: string;
    current?: boolean;
};

export const timeline: Role[] = [
    {
        role: "security engineer intern",
        org: {
            name: "1Password",
            url: "https://1password.com/",
            logo: "/logos/1pass.png",
        },
        date: "now",
        detail: "building tooling for bug bounty and vuln management",
        current: true,
    },
    {
        role: "security research assistant",
        org: {
            name: "UBC",
            url: "https://systopia.cs.ubc.ca/",
            logo: "/logos/ubc.jpeg",
        },
        date: "[summer 2026]",
    },
    {
        role: "software engineer intern",
        org: {
            name: "Aquatic Informatics",
            url: "https://aquaticinformatics.com/",
            logo: "/logos/aquatic_informatics.jpeg",
        },
        date: "[winter 2026]",
    },
    {
        role: "ctfs",
        joiner: "with",
        org: {
            name: "Maple Bacon",
            url: "https://maplebacon.org/",
            logo: "/logos/maple_bacon.png",
        },
        date: "[2025]–now",
    },
];
