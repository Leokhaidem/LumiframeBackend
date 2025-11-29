import { PrismaClient } from "../generated/prisma/index.js";
// import {PrismaClient} from "@prisma/index.js"
const globalForPrisma = globalThis;
const prisma = globalForPrisma.prisma ||
    new PrismaClient({
        log: ["query", "error", "warn", "info"],
    });
if (process.env.NODE_ENV !== "production")
    globalForPrisma.prisma = prisma;
export default prisma;
//# sourceMappingURL=client.js.map