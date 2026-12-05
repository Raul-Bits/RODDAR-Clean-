import { usuarioController } from "./modules/usuario-module";
import { organizacaoController } from "./modules/organizacao-module";
import { membroOrganizacaoController } from "./modules/membro-module";
import { veiculoController } from "./modules/veiculo-module";
import { viagemController } from "./modules/viagem-module";
import { financeiroController } from "./modules/financeiro-module";
import { comprovanteController } from "./modules/comprovante-module";
import { resumoController } from "./modules/resumo-module";

export const controles = {
    usuarioController,
    organizacaoController,
    membroOrganizacaoController,
    veiculoController,
    viagemController,
    financeiroController,
    comprovanteController,
    resumoController,
};