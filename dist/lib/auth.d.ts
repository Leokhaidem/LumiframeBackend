export declare const auth: import("better-auth").Auth<{
    session: {
        expiresIn: number;
        updateAge: number;
    };
    user: {
        additionalFields: {
            bio: {
                type: "string";
                required: false;
            };
            plan: {
                type: "string";
                required: false;
                defaultValue: string;
            };
        };
    };
    advanced: {
        useSecureCookies: boolean;
    };
    socialProviders?: Record<string, any>;
    database: (options: import("better-auth").BetterAuthOptions) => import("@better-auth/core/db/adapter").DBAdapter<import("better-auth").BetterAuthOptions>;
    emailAndPassword: {
        enabled: true;
        autoSignIn: true;
        requireEmailVerification: false;
    };
}>;
//# sourceMappingURL=auth.d.ts.map