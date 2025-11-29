export declare class ProjectService {
    createProject(userId: string, data: {
        title: string;
        description: string;
        coverImage: string;
        portfolioId: string;
    }): Promise<{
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
    }>;
    getProjectsByPortfolio(portfolioId: string, userId: string): Promise<({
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
    })[]>;
    getProjectById(projectId: string, userId: string): Promise<{
        portfolio: {
            userId: string;
            title: string;
        };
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
    }>;
    updateProject(projectId: string, userId: string, data: {
        title?: string;
        description?: string;
        coverImage?: string;
    }): Promise<{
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
    }>;
    deleteProject(projectId: string, userId: string): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=project.service.d.ts.map