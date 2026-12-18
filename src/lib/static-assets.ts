import fs from "node:fs";
import path from "node:path";
import { REPORT_FIGURES } from "@/data/results";

/**
 * Checks on the server whether a static figure file has already been placed in
 * `public/images/report/<filename>` so the client does not emit 404 requests
 * when a slot is still waiting for an image upload.
 */
export function hasStaticReportFigure(filename: string): boolean {
  const safeName = path.basename(filename);
  const fullPath = path.join(
    process.cwd(),
    "public",
    "images",
    "report",
    safeName
  );
  return fs.existsSync(fullPath);
}

export function getFigureAvailabilityMap(): Record<string, boolean> {
  const result: Record<string, boolean> = {};
  for (const figure of Object.values(REPORT_FIGURES)) {
    result[figure.id] = hasStaticReportFigure(figure.filename);
  }
  return result;
}
