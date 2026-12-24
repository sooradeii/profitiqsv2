import widths from "./data/widths.json";
// Picks the right file size for a cut-out picture. "size" is how wide it is shown, as a CSS width.
export const pic = (n, size) => {
  const [s, m, l] = widths[n];
  return { src: `/hero/${n}.webp`, srcSet: `/hero/s/${n}.webp ${s}w, /hero/m/${n}.webp ${m}w, /hero/${n}.webp ${l}w`, sizes: typeof size === "number" ? `${Math.round(size)}px` : size };
};
