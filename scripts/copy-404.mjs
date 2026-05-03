import { copyFile, stat } from 'node:fs/promises'
import { resolve } from 'node:path'

const indexPath = resolve('dist/index.html')
const notFoundPath = resolve('dist/404.html')

await stat(indexPath)
await copyFile(indexPath, notFoundPath)
