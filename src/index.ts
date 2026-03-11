import "dotenv/config";
import app from "./app";
import { config } from "./config";
import { getPrismaClient } from "./config/prisma";

async function bootstrap(): Promise<void> {
  const prisma = getPrismaClient();
  await prisma.$connect();

  app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
  });
}

bootstrap().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
