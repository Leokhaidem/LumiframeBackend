import { PortfolioService } from "../services/portfolio.service.js";
const portfolioService = new PortfolioService();
export class PortfolioController {
    async create(req, res, next) {
        try {
            const { title, templateId } = req.body;
            if (!title || !templateId) {
                return res.status(400).json({
                    status: "error",
                    message: "Title and templateId are required",
                });
            }
            const portfolio = await portfolioService.createPortfolio(req.user.id, {
                title,
                templateId,
            });
            res.status(201).json({ status: "success", data: portfolio });
        }
        catch (error) {
            next(error);
        }
    }
    async getAll(req, res, next) {
        try {
            const portfolios = await portfolioService.getPortfolios(req.user.id);
            res.json({ status: "success", data: portfolios });
        }
        catch (error) {
            next(error);
        }
    }
    async getById(req, res, next) {
        try {
            console.log("inside controller");
            const { id } = req.params;
            console.log("after id");
            if (!id) {
                return res
                    .status(400)
                    .json({ status: "error", message: "Portfolio ID is required" });
            }
            const portfolio = await portfolioService.getPortfolioById(id, req.user.id);
            res.json({ status: "success", data: portfolio });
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
                    .json({ status: "error", message: "Portfolio ID is required" });
            }
            const { title, templateId } = req.body;
            const portfolio = await portfolioService.updatePortfolio(id, req.user.id, { title, templateId });
            res.json({ status: "success", data: portfolio });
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
                    .json({ status: "error", message: "Portfolio ID is required" });
            }
            const result = await portfolioService.deletePortfolio(id, req.user.id);
            res.json({ status: "success", data: result });
        }
        catch (error) {
            next(error);
        }
    }
}
//# sourceMappingURL=portfolio.controller.js.map