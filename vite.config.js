import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'

// Course handouts stay local. Only offer links when the complete set is present.
const hasHandouts = ['notes', 'sheets'].every((dir) =>
  Array.from({ length: 12 }, (_, i) => `public/${dir}/${i}.pdf`).every(existsSync),
)

export default defineConfig({ define: { __HAS_HANDOUTS__: hasHandouts } })
