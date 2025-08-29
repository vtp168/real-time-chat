import express from 'express';
import { Server } from 'socket.io';
import { createServer } from 'node:http';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import { dbConnect } from './database/db.js';
import userRoute from './routes/user.route.js';
import authRoute from './routes/auth.route.js';
import messageRoute from './routes/message.route.js';
import { authenticate } from './middlewares/index.js';
import morgan from 'morgan'; //see all reguests in console
dotenv.config();


await dbConnect().catch((err) => {
    console.log(err)
})

const app = express();
const server = createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*', // Allow all origins (change in production)
    }
});
const PORT = process.env.PORT || 9000;

app.use(cors())
// POST & PATCH & PUT
app.use(bodyParser.json())
//app.use(morgan('combined')) // Log all requests to the console

app.use('/api/users',
    //limiter(60 * 1000, 30), // 1 minute, 30 requests
   // authenticate,
    userRoute);

app.use('/api/auth',
    //limiter(60 * 60 * 1000, 3), // 1 hour, 3 requests
    authRoute);    


app.use('/api/messages',
    //limiter(60 * 60 * 1000, 3), // 1 hour, 3 requests
    messageRoute);     

app.get('/', (req, res) => {
    res.send('Hello, World!');
})

io.on('connection', (socket) => {
    console.log('A user connected');

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });

    // Listen for new messages
    socket.on('chat message', async (msg) => {
        try {
              // Broadcast the message to all connected clients
            io.emit('chat message', msg);
            } catch (error) {
              console.error('Error sending message:', error);
            }
          });
});

server.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT}`);
});