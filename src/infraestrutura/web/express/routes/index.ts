import { Router } from "express";
import UsuarioRoutes from "./UsuarioRoutes";
import OrganizacaoRoutes from "./OrganizacaoRoutes";
import MembroOrganizacaoRoutes from "./MembroOrganizacaoRoutes";
import VeiculoRoutes from "./VeiculoRoutes";
import ViagemRoutes from "./ViagemRoutes";
import FinanceiroRoutes from "./FinanceiroRoutes";
import ComprovanteRoutes from "./ComprovanteRoutes";
import ResumoRoutes from "./ResumoRoutes";

const router: Router = Router();

router.use(UsuarioRoutes);
router.use(OrganizacaoRoutes);
router.use(MembroOrganizacaoRoutes);
router.use(VeiculoRoutes);
router.use(ViagemRoutes);
router.use(FinanceiroRoutes);
router.use(ComprovanteRoutes);
router.use(ResumoRoutes);

export default router;