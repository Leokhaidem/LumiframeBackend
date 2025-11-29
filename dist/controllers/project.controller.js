import { ProjectService } from '../services/project.service.js';
const projectService = new ProjectService();
export class ProjectController {
    async create(req, res, next) {
        try {
            const { title, description, coverImage, portfolioId } = req.body;
            if (!title || !description || !coverImage || !portfolioId) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Title, description, coverImage, and portfolioId are required',
                });
            }
            const project = await projectService.createProject(req.user.id, {
                title,
                description,
                coverImage,
                portfolioId,
            });
            res.status(201).json({ status: 'success', data: project });
        }
        catch (error) {
            next(error);
        }
    }
    async getByPortfolio(req, res, next) {
        try {
            const { portfolioId } = req.params;
            if (!portfolioId) {
                return res
                    .status(400)
                    .json({ status: "error", message: "Portfolio ID is required" });
            }
            const projects = await projectService.getProjectsByPortfolio(portfolioId, req.user.id);
            res.json({ status: 'success', data: projects });
        }
        catch (error) {
            next(error);
        }
    }
    async getById(req, res, next) {
        try {
            const { id } = req.params;
            if (!id) {
                return res
                    .status(400)
                    .json({ status: "error", message: "project ID is required" });
            }
            const project = await projectService.getProjectById(id, req.user.id);
            res.json({ status: 'success', data: project });
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const { id } = req.params;
            if (!id) {
                return res
                    .status(400)
                    .json({ status: "error", message: "Project ID is required" });
            }
            const { title, description, coverImage } = req.body;
            const project = await projectService.updateProject(id, req.user.id, {
                title,
                description,
                coverImage,
            });
            res.json({ status: 'success', data: project });
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            const { id } = req.params;
            if (!id) {
                return res
                    .status(400)
                    .json({ status: "error", message: "Project ID is required" });
            }
            const result = await projectService.deleteProject(id, req.user.id);
            res.json({ status: 'success', data: result });
        }
        catch (error) {
            next(error);
        }
    }
}
//# sourceMappingURL=project.controller.js.map