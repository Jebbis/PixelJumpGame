import type { Level } from "./types";

// Dynamically import all JSON files from the Levels folder
const levelModules = import.meta.glob("./Levels/*.json", { eager: true });

// Convert to array and sort by filename
const loadLevels = (): Level[] => {
  const levels: Level[] = [];

  // Get all level file paths and sort them
  const sortedPaths = Object.keys(levelModules).sort();

  for (const path of sortedPaths) {
    const module = levelModules[path] as { default: Level };
    levels.push(module.default);
  }

  return levels;
};

export const DEFAULT_LEVELS: Level[] = loadLevels();
