import { Router } from "express";
import { controles } from "../../../../configuracao/compositionRoot";

const router: Router = Router();

router.get("/viagens/:viagemId/resumo", (req, res) => {
    controles.resumoController.porViagem(req, res);
});

router.get("/organizacoes/:organizacaoId/resumo", (req, res) => {
    controles.resumoController.consolidado(req, res);
});

export default router;