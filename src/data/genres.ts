export interface Genre {
  name: string;
  platform: string;
  c1: string;
  c2: string;
}

export const homeGenres: Genre[] = [
  { name: "Action", platform: "PS5", c1: "#1A0B02", c2: "#FF5A00" },
  { name: "Racing", platform: "PS5 · PS4", c1: "#2A2A2E", c2: "#FFFFFF" },
  { name: "Sports", platform: "PS5 · PS4", c1: "#2B1204", c2: "#FF7A2E" },
  { name: "Adventure", platform: "PS5", c1: "#18181B", c2: "#FF5A00" },
  { name: "Family", platform: "PS4 · PS5", c1: "#3A1A06", c2: "#F4F4F5" },
  { name: "Fighting", platform: "PS4 · PS5", c1: "#111113", c2: "#FF7A2E" },
];

export const kidsGenres: Genre[] = [
  { name: "Family", platform: "PS5 · PS4", c1: "#FF5A00", c2: "#0A0A0B" },
  { name: "Puzzle", platform: "PS4 · PS5", c1: "#18181B", c2: "#FF5A00" },
  { name: "Racing", platform: "PS5 · PS4", c1: "#2A2A2E", c2: "#FFFFFF" },
  { name: "Adventure", platform: "PS5", c1: "#3A1A06", c2: "#FF7A2E" },
  { name: "Sports", platform: "PS4 · PS5", c1: "#111113", c2: "#F4F4F5" },
];
