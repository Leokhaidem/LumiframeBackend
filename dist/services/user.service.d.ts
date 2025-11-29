import { Plan } from '../generated/prisma/index.js';
export declare class UserService {
    getUserById(userId: string): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        emailVerified: boolean;
        image: string | null;
        bio: string | null;
        plan: import("../generated/prisma/index.js").$Enums.Plan;
        role: import("../generated/prisma/index.js").$Enums.Role;
        portfolios: {
            id: string;
            createdAt: Date;
            title: string;
        }[];
    }>;
    updateUser(userId: string, data: {
        name?: string;
        bio?: string;
        image?: string;
    }): Promise<{
        name: string;
        id: string;
        email: string;
        image: string | null;
        bio: string | null;
        plan: import("../generated/prisma/index.js").$Enums.Plan;
    }>;
    upgradePlan(userId: string, plan: Plan): Promise<{
        id: string;
        plan: import("../generated/prisma/index.js").$Enums.Plan;
    }>;
    deleteUser(userId: string): Promise<{
        message: string;
    }>;
    getUserStats(userId: string): Promise<{
        portfolios: number;
        projects: number;
        photos: number;
    }>;
}
//# sourceMappingURL=user.service.d.ts.map