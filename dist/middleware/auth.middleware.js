import { auth } from "../lib/auth.js";
import { UserService } from "../services/user.service.js";
const userService = new UserService();
export const authenticateUser = async (req, res, next) => {
    try {
        const session = await auth.api.getSession({
            headers: req.headers,
        });
        if (!session) {
            return res.status(401).json({
                success: false,
                message: "Authentication required",
            });
        }
        const fullUser = await userService.getUserById(session.user.id);
        console.log(fullUser);
        // const fullUser = await getFullUser(session.user.id);
        if (!fullUser) {
            return res.status(401).json({
                success: false,
                message: "User not found",
            });
        }
        // Map the session user to our interface
        req.user = {
            id: fullUser.id,
            email: fullUser.email,
            name: fullUser.name,
            image: fullUser.image,
            bio: fullUser.bio,
            plan: fullUser.plan,
            role: fullUser.role,
            createdAt: fullUser.createdAt,
            updatedAt: fullUser.updatedAt,
            emailVerified: fullUser.emailVerified,
        };
        next();
    }
    catch (error) {
        console.error("Authentication error:", error);
        return res.status(401).json({
            success: false,
            message: "Invalid authentication",
        });
    }
};
export const optionalAuth = async (req, res, next) => {
    try {
        const session = await auth.api.getSession({
            headers: req.headers,
        });
        if (session) {
            // Map the session user to our interface
            const fullUser = await userService.getUserById(session.user.id);
            // const fullUser = await getFullUser(session.user.id);
            if (fullUser) {
                req.user = {
                    id: fullUser.id,
                    email: fullUser.email,
                    name: fullUser.name,
                    image: fullUser.image,
                    bio: fullUser.bio,
                    plan: fullUser.plan,
                    role: fullUser.role,
                    createdAt: fullUser.createdAt,
                    updatedAt: fullUser.updatedAt,
                    emailVerified: fullUser.emailVerified,
                };
            }
        }
        next();
    }
    catch (error) {
        // Continue without authentication for optional auth
        next();
    }
};
export const requireAdmin = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: "Authentication required",
        });
    }
    if (req.user.role !== "ADMIN") {
        return res.status(403).json({
            success: false,
            message: "Admin access required",
        });
    }
    next();
};
//# sourceMappingURL=auth.middleware.js.map