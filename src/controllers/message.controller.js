import { MessageModel } from '../models/message.model.js';
import asyncHandler from 'express-async-handler';

export const createMessage = asyncHandler(async (req, res) => {
    const { username, text } = req.body;
    const message = new MessageModel({ username, text });
    await message.save();
    return res.status(201).json(message);
});

export const getAllMessages = asyncHandler(async (req, res) => {
    const messages = await MessageModel.find().sort({ timestamp: 1 });
    return res.status(200).json(messages);
});

