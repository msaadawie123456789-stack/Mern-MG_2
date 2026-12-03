const { MongoMemoryServer } = require('mongodb-memory-server')
const { spawn, spawnSync } = require('child_process')

async function start() {
  const mongo = await MongoMemoryServer.create()
  const env = { ...process.env, MONGO_URI: mongo.getUri() }

  console.log('Temporary MongoDB started')

  const seed = spawnSync(process.execPath, ['seed/seed.js'], { cwd: __dirname, env, stdio: 'inherit' })
  if (seed.status !== 0) console.log('Seed finished with status:', seed.status)

  const server = spawn(process.execPath, ['index.js'], { cwd: __dirname, env, stdio: 'inherit' })

  const stop = async () => {
    server.kill('SIGTERM')
    await mongo.stop()
    process.exit(0)
  }

  process.on('SIGINT', stop)
  process.on('SIGTERM', stop)
}

start().catch(error => {
  console.error(error)
  process.exit(1)
})
