import prisma from "../../prisma/prismaClient.js";
const MapService = {
  getAll: async () => {
    const maps = await prisma.map.findMany();
    return maps;
  },
};

export default MapService;
