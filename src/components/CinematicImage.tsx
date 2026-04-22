import GridDistortion from "./GridDistortion";

interface CinematicImageProps {
  src: string;
  alt?: string;
  mood?: "wood" | "wine" | "coffee" | "tea" | "garden" | "none";
  className?: string;
  grid?: number;
  mouse?: number;
  strength?: number;
  relaxation?: number;
}

const moodOverlay: Record<string, string> = {
  wood:   "linear-gradient(135deg, rgba(200,120,30,0.18) 0%, rgba(100,60,10,0.14) 100%)",
  wine:   "linear-gradient(135deg, rgba(80,5,20,0.38) 0%, rgba(40,0,15,0.30) 100%)",
  coffee: "linear-gradient(135deg, rgba(160,130,90,0.16) 0%, rgba(80,65,45,0.12) 100%)",
  tea:    "linear-gradient(135deg, rgba(100,180,140,0.12) 0%, rgba(30,100,70,0.10) 100%)",
  garden: "linear-gradient(135deg, rgba(60,140,40,0.14) 0%, rgba(20,80,15,0.12) 100%)",
  none:   "none",
};

const moodVignette: Record<string, string> = {
  wood:   "radial-gradient(ellipse at 30% 40%, transparent 30%, rgba(101,50,10,0.35) 100%)",
  wine:   "radial-gradient(ellipse at 50% 50%, transparent 20%, rgba(60,5,20,0.55) 100%)",
  coffee: "radial-gradient(ellipse at 40% 30%, transparent 35%, rgba(40,30,20,0.30) 100%)",
  tea:    "radial-gradient(ellipse at 60% 40%, transparent 40%, rgba(10,40,30,0.20) 100%)",
  garden: "radial-gradient(ellipse at 40% 30%, transparent 35%, rgba(10,40,15,0.25) 100%)",
  none:   "none",
};

export default function CinematicImage({
  src,
  mood = "none",
  className = "",
  grid = 16,
  mouse = 0.12,
  strength = 0.13,
  relaxation = 0.93,
}: CinematicImageProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <GridDistortion
        imageSrc={src}
        grid={grid}
        mouse={mouse}
        strength={strength}
        relaxation={relaxation}
        className="w-full h-full"
      />
      {/* Mood colour overlay */}
      {mood !== "none" && (
        <div
          className="absolute inset-0 pointer-events-none mix-blend-multiply"
          style={{ background: moodOverlay[mood] }}
        />
      )}
      {/* Vignette */}
      {mood !== "none" && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: moodVignette[mood] }}
        />
      )}
      {/* Grain */}
      <div
        className="absolute inset-0 pointer-events-none mix-blend-overlay"
        style={{
          opacity: 0.04,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`,
          backgroundSize: "128px",
        }}
      />
    </div>
  );
}
