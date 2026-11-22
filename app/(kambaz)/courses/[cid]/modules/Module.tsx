import { useState, type ReactNode } from "react";
import ModuleControlButtons from "./ModuleControlButtons";

export default function Module({
  moduleId,
  title,
  editing,
  onRename,
  onRemove,
  children,
}: {
  moduleId: string;
  title: string;
  editing?: boolean;
  onRename: (name: string) => void;
  onRemove: (moduleId: string) => void;
  children?: ReactNode;
}) {
  const [name, setName] = useState(title);
  return (
    <li className="wd-module mb-5 overflow-hidden border border-neutral-400 p-0 text-xl">
      <div className="wd-title flex items-center justify-between bg-neutral-200 p-3 ps-2">
        {editing ? (
          <input
            className="w-full max-w-md rounded border border-neutral-300 px-2 py-1 text-base"
            value={name}
            autoFocus
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onRename(name);
            }}
          />
        ) : (
          <span>{title}</span>
        )}
        <ModuleControlButtons moduleId={moduleId} onRemove={onRemove} />
      </div>
      <ul className="wd-lessons m-0 list-none p-0">{children}</ul>
    </li>
  );
}
