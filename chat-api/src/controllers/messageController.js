const Message = require('../models/Message');
const Chat = require('../models/Chat');

const getMessages = async (req, res, next) => {
  try {
    const { chatId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;

    const skip = (page - 1) * limit;

    const total = await Message.countDocuments({ chatId });
    const messages = await Message.find({ chatId })
      .populate('senderId', 'username avatar')
      .sort({ createdAt: 1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      data: {
        messages,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
      message: 'Mensajes obtenidos exitosamente',
    });
  } catch (error) {
    next(error);
  }
};

const sendMessage = async (req, res, next) => {
  try {
    const { chatId, content } = req.body;
    const senderId = req.user.id;

    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Chat no encontrado',
      });
    }

    if (!chat.participants.includes(senderId)) {
      return res.status(403).json({
        success: false,
        data: null,
        message: 'No sos participante de este chat',
      });
    }

    const message = await Message.create({ chatId, senderId, content });

    chat.lastMessage = message._id;
    await chat.save();

    const populatedMessage = await message.populate(
      'senderId',
      'username avatar'
    );

    res.status(201).json({
      success: true,
      data: populatedMessage,
      message: 'Mensaje enviado exitosamente',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMessages, sendMessage };