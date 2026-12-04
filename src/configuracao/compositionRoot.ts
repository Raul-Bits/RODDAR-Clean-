import { criarUsuarioController } from "./modules/usuario-module";
import { criarOrganizacaoController } from "./modules/organizacao-module";
import { criarMembroOrganizacaoController } from "./modules/membro-module";
import { criarVeiculoController } from "./modules/veiculo-module";
import { criarViagemController } from "./modules/viagem-module";
import { criarFinanceiroController } from "./modules/financeiro-module";
import { criarComprovanteController } from "./modules/comprovante-module";
import { criarResumoController } from "./modules/resumo-module";

export const controles = {
    usuarioController: criarUsuarioController(),
    organizacaoController: criarOrganizacaoController(),
    membroOrganizacaoController: criarMembroOrganizacaoController(),
    veiculoController: criarVeiculoController(),
    viagemController: criarViagemController(),
    financeiroController: criarFinanceiroController(),
    comprovanteController: criarComprovanteController(),
    resumoController: criarResumoController(),
};