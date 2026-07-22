const Chat = require('../models/Chat');

const getChats = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const chats = await Chat.find({ participants: userId })
      .populate('participants', 'username avatar status')
      .populate('lastMessage')
      .sort({ updatedAt: -1 });

    res.json({
      success: true,
      data: chats,
      message: 'Chats obtenidos exitosamente',
    });
  } catch (error) {
    next(error);
  }
};

const getChatById = async (req, res, next) => {
  try {
    const chat = await Chat.findById(req.params.id)
      .populate('participants', 'username avatar status')
      .populate('lastMessage');

    if (!chat) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Chat no encontrado',
      });
    }

    res.json({
      success: true,
      data: chat,
      message: 'Chat obtenido exitosamente',
    });
  } catch (error) {
    next(error);
  }
};

const createChat = async (req, res, next) => {
  try {
    const { name, participantIds, isGroup } = req.body;
    const userId = req.user.id;

    const allParticipants = [...new Set([userId, ...participantIds])];

    const chat = await Chat.create({
      name,
      isGroup: isGroup || false,
      participants: allParticipants,
      createdBy: userId,
    });

    const populatedChat = await chat.populate(
      'participants',
      'username avatar status'
    );

    res.status(201).json({
      success: true,
      data: populatedChat,
      message: 'Chat creado exitosamente',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getChats, getChatById, createChat };