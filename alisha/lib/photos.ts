// Server-only: reads the file system.
import { existsSync } from "node:fs"
import path from "node:path"

import { ALL_CAKES } from "@/lib/cakes"

/** Menu photos that have actually been added to /public. */
export function availablePhotos() {
  return ALL_CAKES.map((c) => c.image).filter((src) =>
    existsSync(path.join(process.cwd(), "public", src))
  )
}
