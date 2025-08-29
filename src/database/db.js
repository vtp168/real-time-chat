import mongoose from "mongoose";

const dbName = "cadt-chat-app";
const mongoURI = 'mongodb://cadt-chat-db:27017';

export async function dbConnect() {
    mongoose.connection.on('connected', () => {
        console.log('Conected: ', dbName);
    })
    await mongoose.connect(mongoURI, {
        dbName
    })
}