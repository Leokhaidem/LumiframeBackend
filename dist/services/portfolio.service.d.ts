export declare class PortfolioService {
    createPortfolio(userId: string, data: {
        title: string;
        templateId: string;
    }): Promise<{
        template: {
            name: string;
            id: string;
            createdAt: Date;
            thumbnail: string;
            description: string;
            isPremium: boolean;
        };
        projects: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            description: string;
            coverImage: string;
            portfolioId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        title: string;
        templateId: string;
    }>;
    getPortfolios(userId: string): Promise<({
        template: {
            name: string;
            id: string;
            createdAt: Date;
            thumbnail: string;
            description: string;
            isPremium: boolean;
        };
        projects: {
            id: string;
            title: string;
            coverImage: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        title: string;
        templateId: string;
    })[]>;
    getPortfolioById(portfolioId: string, userId: string): Promise<{
        template: {
            name: string;
            id: string;
            createdAt: Date;
            thumbnail: string;
            description: string;
            isPremium: boolean;
        };
        projects: ({
            photos: {
                id: string;
                createdAt: Date;
                projectId: string;
                imageUrl: string;
                caption: string | null;
            }[];
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            description: string;
            coverImage: string;
            portfolioId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        title: string;
        templateId: string;
    }>;
    updatePortfolio(portfolioId: string, userId: string, data: {
        title?: string;
        templateId?: string;
    }): Promise<{
        template: {
            name: string;
            id: string;
            createdAt: Date;
            thumbnail: string;
            description: string;
            isPremium: boolean;
        };
        projects: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            description: string;
            coverImage: string;
            portfolioId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        title: string;
        templateId: string;
    }>;
    deletePortfolio(portfolioId: string, userId: string): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=portfolio.service.d.ts.map