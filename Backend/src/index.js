import { app } from "./app.js"
import dotenv from "dotenv"
dotenv.config()


const port = process.env.PORT

try {
    app.listen(port, () => {
    console.log(`SERVER IS RUNNING`)
})
} catch (error) {
  console.log(`FAILED TO START SERVER: ${ error }`)  
}