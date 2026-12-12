import { connect, set } from 'mongoose'

// mongoose 7+ defaults strictQuery to false; keep 6's behaviour of dropping unknown filter keys
set('strictQuery', true)

export default function startMongo() {
  return connect(process.env.MONGO)
}
