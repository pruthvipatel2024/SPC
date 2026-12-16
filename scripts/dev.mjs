import { spawn } from 'node:child_process'

const isWin = process.platform === 'win32'
const npmCmd = isWin ? 'npm.cmd' : 'npm'

function runService(name, args) {
  const child = spawn(npmCmd, args, {
    stdio: 'inherit',
    shell: isWin,
  })
  child.on('exit', (code) => {
    if (code !== null && code !== 0) {
      console.error(`[${name}] exited with code ${code}`)
    }
  })
  return child
}

const backend = runService('backend', ['--prefix', 'backend', 'run', 'dev'])
const frontend = runService('frontend', ['--prefix', 'frontend', 'run', 'dev'])

function shutdown() {
  backend.kill()
  frontend.kill()
  process.exit(0)
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
