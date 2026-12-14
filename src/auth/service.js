import prisma from "../../prisma/prismaClient.js";
const AuthService = {
  checkToken: async (playerId) => {
    const player = await prisma.player.findUnique({
      where: { id: playerId },
    });

    if (!player) {
      throw new Error("Player not found");
    }

    return {
      isLoggedIn: true,      
      player: {
        id: player.id,
        email: player.email,
        username: player.username,
        language: player.language,
        activeGameId: player.activeGameId ?? null,
      },
    };
  },
};

export default AuthService;
