import React from 'react';
import { ArrowLeft, Shield, AlertTriangle, CheckCircle, Lock, Eye, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const SegurancaInvestimentos = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link to="/" className="flex items-center text-blue-900 hover:text-blue-700">
            <ArrowLeft className="h-5 w-5 mr-2" />
            Voltar ao Início
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-blue-900 mb-4">
              Segurança nos Investimentos
            </h1>
            <p className="text-lg text-gray-700">
              Como proteger seu dinheiro e evitar armadilhas comuns no mundo dos investimentos.
            </p>
          </div>

          {/* Introduction */}
          <div className="bg-green-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-green-800 mb-4">
              Por que a segurança é fundamental?
            </h2>
            <p className="text-gray-700 mb-4">
              Investir com segurança não significa apenas escolher ativos de baixo risco. 
              Significa também proteger-se de golpes, escolher instituições confiáveis e 
              entender os riscos de cada investimento.
            </p>
            <p className="text-gray-700">
              No Brasil, existem órgãos reguladores e mecanismos de proteção que garantem 
              mais segurança aos investidores. Conhecê-los é essencial.
            </p>
          </div>

          {/* Regulatory Bodies */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              <Lock className="inline h-8 w-8 mr-3" />
              Órgãos Reguladores e Proteção
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">CVM - Comissão de Valores Mobiliários</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Regula o mercado de capitais</li>
                  <li>• Fiscaliza corretoras e fundos</li>
                  <li>• Protege investidores</li>
                  <li>• Autoriza ofertas públicas</li>
                </ul>
                <p className="text-sm text-blue-600 mt-3">
                  ✓ Sempre verifique se a corretora é autorizada pela CVM
                </p>
              </div>

              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-green-800 mb-4">Banco Central do Brasil</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Regula bancos e financeiras</li>
                  <li>• Controla o sistema financeiro</li>
                  <li>• Define a taxa Selic</li>
                  <li>• Supervisiona o FGC</li>
                </ul>
                <p className="text-sm text-green-600 mt-3">
                  ✓ Garante a solidez do sistema bancário
                </p>
              </div>

              <div className="bg-yellow-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-yellow-800 mb-4">FGC - Fundo Garantidor de Créditos</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Protege até R$ 250.000 por CPF</li>
                  <li>• Cobre CDB, LCI, LCA, poupança</li>
                  <li>• Limite de R$ 1 milhão a cada 4 anos</li>
                  <li>• Funciona como um "seguro"</li>
                </ul>
                <p className="text-sm text-yellow-600 mt-3">
                  ✓ Sua proteção em renda fixa
                </p>
              </div>

              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-purple-800 mb-4">B3 - Bolsa de Valores</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Ambiente seguro para negociação</li>
                  <li>• Clearing de garantias</li>
                  <li>• Transparência nas operações</li>
                  <li>• Custódia de ativos</li>
                </ul>
                <p className="text-sm text-purple-600 mt-3">
                  ✓ Suas ações ficam em seu nome na B3
                </p>
              </div>
            </div>
          </div>

          {/* Investment Safety Levels */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              Níveis de Segurança dos Investimentos
            </h2>
            
            <div className="space-y-4">
              <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
                <div className="flex items-center mb-3">
                  <Shield className="h-6 w-6 text-green-600 mr-2" />
                  <h3 className="text-xl font-semibold text-green-800">Risco Muito Baixo</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Investimentos:</h4>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Tesouro Direto</li>
                      <li>• Poupança</li>
                      <li>• CDB com FGC</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Características:</h4>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Garantia do governo ou FGC</li>
                      <li>• Rentabilidade previsível</li>
                      <li>• Ideal para reserva de emergência</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-lg">
                <div className="flex items-center mb-3">
                  <AlertTriangle className="h-6 w-6 text-yellow-600 mr-2" />
                  <h3 className="text-xl font-semibold text-yellow-800">Risco Baixo a Médio</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Investimentos:</h4>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Debêntures</li>
                      <li>• Fundos de Renda Fixa</li>
                      <li>• CRIs e CRAs</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Características:</h4>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Sem garantia do FGC</li>
                      <li>• Risco de crédito do emissor</li>
                      <li>• Rentabilidade maior</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                <div className="flex items-center mb-3">
                  <AlertTriangle className="h-6 w-6 text-red-600 mr-2" />
                  <h3 className="text-xl font-semibold text-red-800">Risco Alto</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Investimentos:</h4>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Ações</li>
                      <li>• Fundos Imobiliários</li>
                      <li>• Criptomoedas</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Características:</h4>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Volatilidade alta</li>
                      <li>• Possibilidade de perdas</li>
                      <li>• Potencial de ganhos maiores</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* How to Choose Safe Brokers */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              <Eye className="inline h-8 w-8 mr-3" />
              Como Escolher uma Corretora Segura
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-green-600">✅ O que verificar:</h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Autorização da CVM</h4>
                      <p className="text-sm text-gray-600">Consulte no site da CVM se a corretora é autorizada</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Reputação no mercado</h4>
                      <p className="text-sm text-gray-600">Pesquise avaliações e tempo de mercado</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Transparência nas taxas</h4>
                      <p className="text-sm text-gray-600">Todas as taxas devem estar claras</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Suporte ao cliente</h4>
                      <p className="text-sm text-gray-600">Teste o atendimento antes de investir</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-red-600">❌ Sinais de alerta:</h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <AlertTriangle className="h-5 w-5 text-red-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Promessas irreais</h4>
                      <p className="text-sm text-gray-600">Rentabilidades muito altas garantidas</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <AlertTriangle className="h-5 w-5 text-red-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Pressão para investir</h4>
                      <p className="text-sm text-gray-600">Urgência excessiva ou "oportunidades únicas"</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <AlertTriangle className="h-5 w-5 text-red-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Falta de transparência</h4>
                      <p className="text-sm text-gray-600">Informações vagas sobre riscos e taxas</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <AlertTriangle className="h-5 w-5 text-red-600 mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Não é regulamentada</h4>
                      <p className="text-sm text-gray-600">Não possui autorização da CVM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Common Scams */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              <AlertTriangle className="inline h-8 w-8 mr-3" />
              Golpes Comuns e Como Evitá-los
            </h2>
            
            <div className="space-y-6">
              <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                <h3 className="text-xl font-semibold text-red-800 mb-4">🚨 Esquemas Ponzi/Pirâmide</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Como identificar:</h4>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Promessas de ganhos muito altos</li>
                      <li>• Necessidade de recrutar pessoas</li>
                      <li>• Falta de produto real</li>
                      <li>• Pagamentos com dinheiro de novos investidores</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Como se proteger:</h4>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Desconfie de rentabilidades muito altas</li>
                      <li>• Pesquise a empresa na CVM</li>
                      <li>• Não invista por pressão</li>
                      <li>• Entenda como o dinheiro é investido</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
                <h3 className="text-xl font-semibold text-yellow-800 mb-4">⚠️ Robôs de Trading Milagrosos</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Como identificar:</h4>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Promessas de ganhos automáticos</li>
                      <li>• "Fórmulas secretas" de trading</li>
                      <li>• Depoimentos falsos</li>
                      <li>• Vendas por redes sociais</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">A realidade:</h4>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Não existe fórmula mágica</li>
                      <li>• Trading é muito arriscado</li>
                      <li>• Maioria dos traders perde dinheiro</li>
                      <li>• Robôs podem ter bugs e falhas</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">💰 Criptomoedas Falsas</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Como identificar:</h4>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Moedas "exclusivas" ou "novas"</li>
                      <li>• Promessas de valorização garantida</li>
                      <li>• Vendas por WhatsApp/Telegram</li>
                      <li>• Não estão em exchanges conhecidas</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Como se proteger:</h4>
                    <ul className="text-gray-700 space-y-1">
                      <li>• Use apenas exchanges regulamentadas</li>
                      <li>• Invista apenas em criptos conhecidas</li>
                      <li>• Estude muito antes de investir</li>
                      <li>• Desconfie de "oportunidades únicas"</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Security Checklist */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              <FileText className="inline h-8 w-8 mr-3" />
              Checklist de Segurança
            </h2>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-4">✅ Antes de investir, verifique:</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-3" />
                    <span className="text-gray-700">A corretora é autorizada pela CVM</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-3" />
                    <span className="text-gray-700">Entendo os riscos do investimento</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-3" />
                    <span className="text-gray-700">Li o prospecto ou lâmina do produto</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-3" />
                    <span className="text-gray-700">Conheço todas as taxas envolvidas</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-3" />
                    <span className="text-gray-700">Tenho reserva de emergência</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-3" />
                    <span className="text-gray-700">Não estou investindo por pressão</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-3" />
                    <span className="text-gray-700">A rentabilidade é realista</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-3" />
                    <span className="text-gray-700">Diversifiquei meus investimentos</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-3" />
                    <span className="text-gray-700">Posso perder esse dinheiro sem problemas</span>
                  </div>
                  <div className="flex items-center">
                    <input type="checkbox" className="mr-3" />
                    <span className="text-gray-700">Pesquisei sobre o investimento</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div className="bg-blue-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">📞 Canais de Denúncia</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">CVM - Comissão de Valores Mobiliários</h4>
                <p className="text-gray-700 text-sm">Site: www.cvm.gov.br</p>
                <p className="text-gray-700 text-sm">Ouvidoria: ouvidoria@cvm.gov.br</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Banco Central do Brasil</h4>
                <p className="text-gray-700 text-sm">Site: www.bcb.gov.br</p>
                <p className="text-gray-700 text-sm">Registrar: 145 (Procon)</p>
              </div>
            </div>
          </div>

          {/* Final Message */}
          <div className="bg-gradient-to-r from-green-100 to-blue-100 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">🛡️ Lembre-se:</h3>
            <p className="text-gray-700 mb-4">
              <strong>Investir com segurança é investir com conhecimento.</strong> Nunca invista em algo que você não entende 
              completamente. Se algo parece bom demais para ser verdade, provavelmente é.
            </p>
            <p className="text-gray-700">
              A educação financeira é sua melhor proteção contra golpes e investimentos ruins. 
              Continue estudando e sempre questione antes de investir.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <Link 
              to="/conteudo" 
              className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors mr-4"
            >
              Ver Mais Conteúdos
            </Link>
            <Link 
              to="/contato" 
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Tirar Dúvidas
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SegurancaInvestimentos;

