import { TemplateService } from '../services/template.service.js';
const templateService = new TemplateService();
export class TemplateController {
    async getAll(req, res, next) {
        try {
            const templates = await templateService.getAllTemplates(req.user?.plan);
            res.json({ status: 'success', data: templates });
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
                    .json({ status: "error", message: "Template ID is required" });
            }
            const template = await templateService.getTemplateById(id);
            res.json({ status: 'success', data: template });
        }
        catch (error) {
            next(error);
        }
    }
    async getFree(req, res, next) {
        try {
            const templates = await templateService.getFreeTemplates();
            res.json({ status: 'success', data: templates });
        }
        catch (error) {
            next(error);
        }
    }
    async getPremium(req, res, next) {
        try {
            const templates = await templateService.getPremiumTemplates();
            res.json({ status: 'success', data: templates });
        }
        catch (error) {
            next(error);
        }
    }
    async create(req, res, next) {
        try {
            const { name, thumbnail, description, isPremium } = req.body;
            if (!name || !thumbnail || !description) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Name, thumbnail, and description are required',
                });
            }
            const template = await templateService.createTemplate({
                name,
                thumbnail,
                description,
                isPremium,
            });
            res.status(201).json({ status: 'success', data: template });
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
                    .json({ status: "error", message: "Template ID is required" });
            }
            const { name, thumbnail, description, isPremium } = req.body;
            const template = await templateService.updateTemplate(id, {
                name,
                thumbnail,
                description,
                isPremium,
            });
            res.json({ status: 'success', data: template });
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
                    .json({ status: "error", message: "Template ID is required" });
            }
            const result = await templateService.deleteTemplate(id);
            res.json({ status: 'success', data: result });
        }
        catch (error) {
            next(error);
        }
    }
}
//# sourceMappingURL=template.controller.js.map