import express from 'express'
import connectDB from './database/db.js';
import dns from './middleware/dns.server.js'

const app = express();
connectDB();




export { app }