import { connect } from './server/db.mjs'
import { createApp } from './server/app.mjs'

const db = await connect()
const app = createApp(db)

export default app
