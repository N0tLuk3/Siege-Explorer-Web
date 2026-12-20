// Where the weapon viewer finds its models: a GitHub repo, like the maps (Siege-Maps). It is made
// by weapons-export.ts. The page first reads weapons.json (made by weapons-list.ts on every build:
// the repo pinned to one commit, so files never change under a visitor); without it the repo's
// main branch is used.
export const WEAPONS_REPO = "N0tLuk3/Siege-Weapons";
export const WEAPON_ASSETS = `https://raw.githubusercontent.com/${WEAPONS_REPO}/main/`;
