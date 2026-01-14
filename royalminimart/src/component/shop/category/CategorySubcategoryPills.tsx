import React from "react";

type Pill = { id?: string; label: string };

type Props = {
  pills: Pill[];
  activeId?: string; // undefined = All
  onChange: (id?: string) => void;
};

export const CategorySubcategoryPills: React.FC<Props> = ({
  pills,
  activeId,
  onChange,
}) => {
  return (
    <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
      {pills.map((p) => {
        const active = (p.id ?? "") === (activeId ?? "");
        return (
          <button
            key={p.id ?? "all"}
            className={[
              "shrink-0 rounded-full px-5 py-2 text-sm font-semibold border transition",
              active
                ? "bg-rose-900 text-white border-rose-900 shadow-sm"
                : "bg-white/90 text-slate-900 border-rose-100 hover:bg-white",
            ].join(" ")}
            onClick={() => onChange(p.id)}
            type="button"
          >
            {p.label}
          </button>
        );
      })}
    </div>
  );
};
