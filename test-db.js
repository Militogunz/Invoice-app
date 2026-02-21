import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const uri = process.env.MONGODB_URI

if (!uri) {
  console.error('Error: MONGODB_URI is not defined in .env.local')
  process.exit(1)
}

console.log('Attempting to connect to MongoDB...')
// Mask the URI for safety in logs
console.log(`URI: ${uri.replace(/:([^:@]+)@/, ':****@')}`)

mongoose.connect(uri)
  .then(() => {
    console.log('Successfully connected to MongoDB!')
    process.exit(0)
  })
  .catch((err) => {
    console.error('Connection failed:', err)
    process.exit(1)
  })
