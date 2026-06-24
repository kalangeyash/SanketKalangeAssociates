const MATERIAL_COLORS: Record<string, string> = {
  "black basalt": "#23211F",
  basalt: "#2C2A27",
  teak: "#7A4A21",
  "salvaged teak": "#6E431E",
  "reclaimed teak": "#83552A",
  "burma teak trusses": "#5C3A18",
  "exposed concrete": "#8F8A82",
  "board-marked concrete": "#9A948A",
  "oil-stained concrete": "#4A443C",
  "lime concrete": "#C9C0B0",
  "lime plaster": "#D9CFBF",
  "lime mortar": "#CEC4B2",
  terracotta: "#A65E3F",
  "country brick": "#9C5B33",
  "load-bearing brick": "#8F5230",
  "rammed earth": "#A8784E",
  laterite: "#9E5B3C",
  "kota stone": "#6E7468",
  sandstone: "#C4A882",
  "cast iron": "#3A3D42",
  "mild steel": "#54575C",
  "weathering steel": "#7B4A32",
  "steel windows": "#43464B",
  "bronze mesh": "#8C6A3A",
  brass: "#8C6A3A",
  "athangudi tile": "#7E4E5A",
  "ash timber": "#C8B393",
  linen: "#D9D2C2",
  canvas: "#CEC8B6",
  water: "#3E5560",
};

function colorFor(material: string): string {
  return MATERIAL_COLORS[material.toLowerCase()] ?? "#8C6A3A";
}

export default function MaterialsPalette({ materials }: { materials: string[] }) {
  return (
    <div>
      <h2 className="mb-8 font-mono text-2xs uppercase tracking-[0.28em] text-limestone">
        Material Palette
      </h2>
      <ul className="flex flex-wrap gap-x-12 gap-y-8">
        {materials.map((material) => (
          <li key={material} className="flex flex-col gap-3">
            <span
              className="block h-10 w-10 border border-rule"
              style={{ backgroundColor: colorFor(material) }}
              aria-hidden="true"
            />
            <span className="max-w-[8rem] font-mono text-2xs leading-relaxed tracking-[0.14em] text-stone-dim">
              {material.toUpperCase()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
