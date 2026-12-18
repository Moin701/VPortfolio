import type { ReactNode } from "react";

export interface TableColumn<T> {
  key: string;
  header: string;
  align?: "left" | "right";
  mono?: boolean;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  caption?: string;
  columns: TableColumn<T>[];
  rows: T[];
  getRowKey: (row: T, index: number) => string;
  isRowHighlighted?: (row: T) => boolean;
  footnote?: string;
}

export function DataTable<T>({
  caption,
  columns,
  rows,
  getRowKey,
  isRowHighlighted,
  footnote,
}: DataTableProps<T>) {
  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-[8px] border border-[#3d3a39] bg-[#101010]">
        <table className="w-full min-w-full border-collapse text-left">
          {caption && (
            <caption className="border-b border-[#3d3a39] bg-[#1a1a1a] px-4 py-3 text-left text-[14px] font-semibold leading-[20px] text-[#f2f2f2]">
              {caption}
            </caption>
          )}
          <thead className="bg-[#1a1a1a]">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={`border-b border-[#3d3a39] px-4 py-3 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-[#bdbdbd] ${
                    col.align === "right" ? "text-right" : "text-left"
                  }`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => {
              const highlighted = isRowHighlighted?.(row) ?? false;
              return (
                <tr
                  key={getRowKey(row, index)}
                  className={`border-t border-[#3d3a39] transition-colors ${
                    highlighted
                      ? "bg-[#1a1a1a] ring-1 ring-inset ring-[#00d992]/40"
                      : "hover:bg-[#1a1a1a]/60"
                  }`}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-4 py-3 text-[14px] leading-[20px] text-[#f2f2f2] ${
                        col.align === "right" ? "text-right" : "text-left"
                      } ${col.mono ? "font-mono tabular-nums" : ""}`}
                    >
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {footnote && (
        <p className="text-[12px] leading-[18px] text-[#8b949e]">{footnote}</p>
      )}
    </div>
  );
}
