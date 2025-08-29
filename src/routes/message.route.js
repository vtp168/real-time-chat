import express from 'express';
import { createMessage, getAllMessages } from '../controllers/message.controller.js';
import { handleValidation } from '../middlewares/index.js';
const MessageRoute = express.Router();

MessageRoute.get('/', getAllMessages);
MessageRoute.post('/',handleValidation,createMessage);

export default MessageRoute;