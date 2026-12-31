// The location name of a point on a map, from a file in rooms/ (made by rooms.ts, which describes it).
export function roomAt({ names, bodies }, x, y, z) {
  const inside = (b) => {
    for (let i = 1; i < b.length; i += 4) if (b[i] * x + b[i + 1] * y + b[i + 2] * z > b[i + 3]) return false;
    return true;
  };
  const b = bodies.find(inside); // the smallest comes first: a stairwell wins over the hall around it
  return b ? names[b[0]] : "";
}
