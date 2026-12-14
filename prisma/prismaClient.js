import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

// Les imports ES sont hoistés : dotenv.config() dans server.js s'exécute APRÈS
// l'évaluation des modules importés. On charge donc l'env ici pour garantir que
// DATABASE_URL est disponible, quel que soit le point d'entrée (server, seed…).
// dotenv ne remplace pas les variables déjà définies (cas Docker avec env_file).
dotenv.config();

// Singleton : une seule instance de PrismaClient partagée par toute
// l'application. Créer un client par fichier (14 auparavant) ouvre autant de
// pools de connexions et peut saturer PostgreSQL.
const globalForPrisma = globalThis;
const prisma = globalForPrisma.__prisma ?? new PrismaClient();
globalForPrisma.__prisma = prisma;

export default prisma;
