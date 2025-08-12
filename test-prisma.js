const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient({ log: ["query", "info", "warn", "error"] });

async function main() {
  try {
    const users = await prisma.user.findMany();
    console.log("Users:", users);
  } catch (error) {
    console.error("Error:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
