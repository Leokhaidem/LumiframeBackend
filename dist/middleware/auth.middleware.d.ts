import type { Request, Response, NextFunction } from "express";
import type { Plan, Role } from "../generated/prisma/index.js";
export interface AuthenticatedRequest extends Request {
    user?: {
        id: string;
        email: string;
        name: string;
        image?: string | null;
        bio?: string | null;
        plan: Plan;
        role: Role;
        createdAt: Date;
        updatedAt: Date;
        emailVerified: boolean;
    };
}
export declare const authenticateUser: (req: AuthenticatedRequest, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const optionalAuth: (req: AuthenticatedRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const requireAdmin: (req: AuthenticatedRequest, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=auth.middleware.d.ts.map