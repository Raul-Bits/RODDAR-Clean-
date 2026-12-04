import { Router } from "express";
import { controles } from "../../../../configuracao/compositionRoot";

const router: Router = Router();

router.post("/veiculos", (req, res) => {
    controles.veiculoController.cadastrar(req, res);
});

router.get("/organizacoes/:organizacaoId/veiculos", (req, res) => {
    controles.veiculoController.listar(req, res);
});

export default router;