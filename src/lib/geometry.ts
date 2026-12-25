/** Points and arcs on a circle around 0 0. Angles are degrees, clockwise from 12 o’clock. */
const round = (n: number) => Number(n.toFixed(1));

export const at = (radius: number, angle: number) => {
  const a = ((angle - 90) * Math.PI) / 180;
  return `${round(radius * Math.cos(a))} ${round(radius * Math.sin(a))}`;
};
export const spoke = (from: number, to: number, angle: number) => `M${at(from, angle)}L${at(to, angle)}`;
export const arc = (radius: number, from: number, to: number) => `M${at(radius, from)}A${radius} ${radius} 0 0 1 ${at(radius, to)}`;
export const range = (n: number) => [...Array(n).keys()];
