import mongoose from 'mongoose'
const DB_NAME = process.env.DB_NAME;


const connectToDb = async () => {
    try {
        const connectionInst = await mongoose.connect(`${process.env.MONGOOSE_URL}/${DB_NAME}`)
        console.log(`DATABASE IS CONNECTED SUCCESSFULLY`)
        console.log(`DATABASE`, connectionInst.connection.name)
        console.log(`HOST`, connectionInst.connection.host)
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}


export default connectToDb