import express from 'express'
import { connect } from './server/db.mjs'
import { createApp } from './server/app.mjs'

const db = await connect()
const app = express()
app.use(createApp(db))

export default app
