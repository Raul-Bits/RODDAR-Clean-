import { Router } from "express";
import { controles } from "../../../../configuracao/compositionRoot";

const router: Router = Router();

router.post("/viagens/:viagemId/comprovantes", (req, res) => {
    controles.comprovanteController.enviar(req, res);
});

router.get("/viagens/:viagemId/comprovantes", (req, res) => {
    controles.comprovanteController.listar(req, res);
});

router.post("/comprovantes/:id/processar", (req, res) => {
    controles.comprovanteController.processar(req, res);
});

router.post("/comprovantes/:id/confirmar", (req, res) => {
    controles.comprovanteController.confirmar(req, res);
});

router.post("/comprovantes/:id/reprocessar", (req, res) => {
    controles.comprovanteController.reprocessar(req, res);
});

export default router;