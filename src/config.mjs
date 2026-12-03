import fs from 'fs'
import path from 'path'
import { pathToFileURL } from 'url'

const DEFAULT_EXTENSIONS = ['.js', '.mjs', '.jsx', '.tsx', '.vue']
const CONFIG_FILES = ['decomment.config.mjs', 'decomment.config.js']

export async function loadConfig(cwd = process.cwd()) {
  const configPath = CONFIG_FILES.map((name) => path.resolve(cwd, name)).find(
    (file) => fs.existsSync(file)
  )

  if (!configPath) return { extensions: DEFAULT_EXTENSIONS }

  const mod = await import(pathToFileURL(configPath).href)
  return {
    extensions: DEFAULT_EXTENSIONS,
    ...(mod.default ?? {})
  }
}
