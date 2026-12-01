import { connect } from '../server/db.mjs'
import { createApp } from '../server/app.mjs'

let databasePromise
const getDatabase = () => {
  if (!databasePromise) {
    databasePromise = connect().catch(error => {
      databasePromise = undefined
      throw error
    })
  }
  return databasePromise
}

const db = Object.fromEntries(['query', 'one', 'all', 'transaction'].map(method => [
  method,
  (...args) => getDatabase().then(database => database[method](...args)),
]))

export default createApp(db)

