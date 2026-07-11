import express from "express";
import userRoute from "./routes/register.route.js";
import connectToDb from './db/db.js'

import { setServer } from "./middleware/dns.server.js";


connectToDb()



const app = express();


app.use(express.json())


app.use("/api/user/", userRoute)




export {app}


