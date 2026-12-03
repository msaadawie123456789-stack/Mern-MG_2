require('dotenv').config()
const mongoose = require("mongoose")

let memoryServer

exports.connectToDB = async () => {
    try {
        let mongoUri = process.env.MONGO_URI

        if (!mongoUri) {
            const { MongoMemoryServer } = require('mongodb-memory-server')
            memoryServer = await MongoMemoryServer.create()
            mongoUri = memoryServer.getUri()
            console.log('Local temporary MongoDB started')
        }

        await mongoose.connect(mongoUri)
        console.log('connected to DB')
    } catch (error) {
        console.log(error)
    }
}

process.on('SIGINT', async () => {
    await mongoose.disconnect()
    if (memoryServer) await memoryServer.stop()
    process.exit(0)
})