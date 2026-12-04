import { Router } from "express";
import { controles } from "../../../../configuracao/compositionRoot";

const router: Router = Router();

// Categorias (RF16)
router.get("/organizacoes/:organizacaoId/categorias", (req, res) => {
    controles.financeiroController.listarCategorias(req, res);
});

// Receitas (RF08)
router.post("/viagens/:viagemId/receitas", (req, res) => {
    controles.financeiroController.criarReceita(req, res);
});
router.get("/viagens/:viagemId/receitas", (req, res) => {
    controles.financeiroController.listarReceitas(req, res);
});
router.put("/receitas/:id", (req, res) => {
    controles.financeiroController.editarReceita(req, res);
});
router.delete("/receitas/:id", (req, res) => {
    controles.financeiroController.removerReceita(req, res);
});

// Despesas (RF09)
router.post("/viagens/:viagemId/despesas", (req, res) => {
    controles.financeiroController.criarDespesa(req, res);
});
router.get("/viagens/:viagemId/despesas", (req, res) => {
    controles.financeiroController.listarDespesas(req, res);
});
router.put("/despesas/:id", (req, res) => {
    controles.financeiroController.editarDespesa(req, res);
});
router.delete("/despesas/:id", (req, res) => {
    controles.financeiroController.removerDespesa(req, res);
});

export default router;