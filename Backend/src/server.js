import { app } from './app.js'
import dotenv from 'dotenv'
dotenv.config()

const port = process.env.PORT


try {
    app.listen(port || 5000, () => {
    console.log(`SERVER IS RUNNING ON PORT: ${port}`)
})
} catch (error) {
    console.log(`SERVER FAILED TO RUN: ${error}`)
    throw error
}