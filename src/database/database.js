import "dotenv/config"
import {PrismaClient } from "../generated/prisma/index.js"
import {PrismaPg} from "@prisma/adapter-pg"

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
});
const prisma = new PrismaClient({ 
    adapter,
    // Se ambiente for dev, me mostre a querry, os erros, e warnin;
    // Se ambiente não for dev, me mostre os erros
    log:
        process.env.NODE_ENV === "dev" ? ["query", "error", "warn"] : ["error"],
 });




// Função para conectar com o banco
const connectDB = async () => {
    try {
        await prisma.$connect();
        console.log("Database connected via Prisma");
    } catch (error) {
        console.error(`Database conection error: ${error.message}`);
    }
}

// Função para desconectar com o banco
const disconnectDB = async () => {
    await prisma.$disconnect();
    console.log("Database connected via Prisma");
};

export {prisma, connectDB, disconnectDB}