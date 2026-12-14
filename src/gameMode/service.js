import prisma from "../../prisma/prismaClient.js";
const GameModeService = {
  getAll: async () => {
    const gameModes = await prisma.gameMode.findMany({
      select: {
        id: true,
        name: true,
      },
    });
    return gameModes;
  },
};

export default GameModeService;

