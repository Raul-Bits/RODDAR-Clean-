import { Router } from "express";
import { controles } from "../../../../configuracao/compositionRoot";

const router: Router = Router();

router.post("/viagens", (req, res) => {
    controles.viagemController.criar(req, res);
});

router.get("/organizacoes/:organizacaoId/viagens", (req, res) => {
    controles.viagemController.listar(req, res);
});

router.patch("/viagens/:id/iniciar", (req, res) => {
    controles.viagemController.iniciar(req, res);
});

router.patch("/viagens/:id/concluir", (req, res) => {
    controles.viagemController.concluir(req, res);
});

router.patch("/viagens/:id/cancelar", (req, res) => {
    controles.viagemController.cancelar(req, res);
});

export default router;