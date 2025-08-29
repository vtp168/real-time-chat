import mongoose from "mongoose";
// Message Schema for storing chat messages
const messageSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

export const MessageModel = mongoose.model('Message', messageSchema);
