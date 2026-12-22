/**
 * Small decorative 3D object made only with CSS 3D transforms (no WebGL):
 * - "torus": dozens of thin rings arranged around a circle, like a ribbed donut.
 * - "sphere": rings rotated around one axis, like a ribbed globe.
 * It spins slowly and tilts a little when the parent `.group` card is hovered.
 */

type Tone = "green" | "blue";

const TONES: Record<Tone, { light: [number, number, number]; dark: [number, number, number]; fill: string; shadow: string }> = {
  green: { light: [167, 243, 208], dark: [13, 148, 136], fill: "rgba(209, 250, 229, 0.28)", shadow: "rgba(6, 95, 70, 0.35)" },
  blue: { light: [191, 219, 254], dark: [37, 99, 235], fill: "rgba(219, 234, 254, 0.28)", shadow: "rgba(30, 64, 175, 0.35)" },
};

const mix = (a: [number, number, number], b: [number, number, number], t: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`;

export function RibbedShape({ variant, tone, size = 150 }: { variant: "torus" | "sphere"; tone: Tone; size?: number }) {
  const c = TONES[tone];
  const fins = variant === "torus" ? 64 : 22;
  const ringRadius = size * 0.3; // torus: distance from centre to the tube
  const tube = variant === "torus" ? size * 0.36 : size * 0.78; // ring diameter

  return (
    <div aria-hidden="true" className="relative" style={{ width: size, height: size, perspective: size * 5 }}>
      {/* soft floor shadow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-[50%] blur-md"
        style={{ bottom: -size * 0.04, width: size * 0.7, height: size * 0.12, background: c.shadow, opacity: 0.45 }}
      />
      <div
        className={`absolute inset-0 transition-transform duration-700 ease-out [transform-style:preserve-3d] ${
          variant === "torus"
            ? "[transform:rotateX(60deg)_rotateY(-16deg)] group-hover:[transform:rotateX(44deg)_rotateY(-30deg)]"
            : "[transform:rotateX(-14deg)_rotateZ(0deg)] group-hover:[transform:rotateX(-30deg)_rotateZ(12deg)]"
        }`}
      >
        <div className={`absolute inset-0 [transform-style:preserve-3d] ${variant === "torus" ? "ribbed-spin-z" : "ribbed-spin-y"}`}>
          {Array.from({ length: fins }, (_, i) => {
            const a = (i / fins) * 360;
            // fake lighting: brighter on one side, darker on the other
            const light = 0.5 + 0.5 * Math.cos(((a - 210) * Math.PI) / 180);
            const color = mix(c.dark, c.light, light);
            const transform =
              variant === "torus"
                ? `rotateZ(${a}deg) translateX(${ringRadius}px) rotateX(90deg)`
                : `rotateY(${(i / fins) * 180}deg)`;
            return (
              <span
                key={i}
                className="absolute left-1/2 top-1/2 rounded-full"
                style={{
                  width: tube,
                  height: tube,
                  marginLeft: -tube / 2,
                  marginTop: -tube / 2,
                  border: `1.5px solid ${color}`,
                  background: variant === "torus" ? c.fill : "transparent",
                  transform,
                  backfaceVisibility: "visible",
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
