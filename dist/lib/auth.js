import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "../prisma/client.js";
// Build social providers conditionally
const socialProviders = {};
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    socialProviders.google = {
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    };
}
if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
    socialProviders.github = {
        clientId: process.env.GITHUB_CLIENT_ID,
        clientSecret: process.env.GITHUB_CLIENT_SECRET,
    };
}
export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true,
        autoSignIn: true,
        requireEmailVerification: false,
    },
    ...(Object.keys(socialProviders).length > 0 && { socialProviders }),
    session: {
        expiresIn: 60 * 60 * 24 * 7, // 7 days
        updateAge: 60 * 60 * 24, // 1 day
    },
    user: {
        additionalFields: {
            bio: {
                type: "string",
                required: false,
            },
            plan: {
                type: "string",
                required: false,
                defaultValue: "FREE",
            },
            // role: {
            //   type: "string",
            //   required: false,
            //   defaultValue: "USER",
            // },
        },
    },
    advanced: {
        useSecureCookies: process.env.NODE_ENV === "production",
    },
});
// export const getFullUser = async (userId: string) => {
//   return await prisma.user.findUnique({
//     where: { id: userId },
//     select: {
//       id: true,
//       email: true,
//       name: true,
//       image: true,
//       bio: true,
//       plan: true,
//       role: true,
//       createdAt: true,
//       updatedAt: true,
//       emailVerified: true,
//     },
//   });
// };
//# sourceMappingURL=auth.js.map