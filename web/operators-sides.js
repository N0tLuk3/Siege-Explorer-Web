// Attackers and defenders as in the game. The game data the catalog is made from names no side, so
// every operator is listed here; one that is missing shows up under "other". Used by operators-export.ts.
export const SIDES = ["attack", "defend", "other"];

const LIST = {
  attack: "Ace, Amaru, Ash, Blackbeard, Blitz, Brava, Buck, Capitão, Deimos, Dokkaebi, Finka, Flores, Fuze, Glaz, Gridlock, Grim, Hibana, IQ, Iana, Jackal, Kali, Lion, Maverick, Montagne, Nomad, Nøkk, Osa, Ram, Rauora, Sens, Sledge, Solid Snake, Striker, Thatcher, Thermite, Twitch, Ying, Zero, Zofia",
  defend: "Alibi, Aruni, Azami, Bandit, Castle, Caveira, Clash, Denari, Doc, Echo, Ela, Fenrir, Frost, Goyo, Jäger, Kaid, Kapkan, Lesion, Maestro, Melusi, Mira, Mozzie, Mute, Oryx, Pulse, Rook, Sentry, Skopos, Smoke, Solis, Tachanka, Thorn, Thunderbird, Tubarão, Valkyrie, Vigil, Wamai, Warden",
};
export const SIDE = Object.fromEntries(Object.entries(LIST).flatMap(([side, names]) => names.split(", ").map((n) => [n, side])));
/** operators whose name is not in the game data, only in the working names of their uniforms */
export const NAMES = { "Operator 51": "Solid Snake", "Operator 68": "Denari" };
