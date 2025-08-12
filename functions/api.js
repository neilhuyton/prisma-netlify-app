const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

exports.handler = async (event, context) => {
  try {
    const method = event.httpMethod;
    const body = event.body ? JSON.parse(event.body) : {};

    if (method === "POST" && event.path.includes("/api/users")) {
      const { name, email } = body;
      const user = await prisma.user.create({
        data: { name, email },
      });
      return {
        statusCode: 201,
        body: JSON.stringify(user),
      };
    }

    if (method === "GET" && event.path.includes("/api/users")) {
      const users = await prisma.user.findMany();
      return {
        statusCode: 200,
        body: JSON.stringify(users),
      };
    }

    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  } catch (error) {
    console.error("Error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Something went wrong" }),
    };
  } finally {
    await prisma.$disconnect();
  }
};
