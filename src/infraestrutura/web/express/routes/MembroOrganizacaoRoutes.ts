import { Router } from "express";
import { controles } from "../../../../configuracao/compositionRoot";

const router: Router = Router();

router.post("/membros", (req, res) => {
    controles.membroOrganizacaoController.vincular(req, res);
});

router.get("/organizacoes/:organizacaoId/membros", (req, res) => {
    controles.membroOrganizacaoController.listar(req, res);
});

export default router;