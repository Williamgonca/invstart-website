import React from 'react';
import { ArrowLeft, DollarSign, Target, TrendingUp, Calendar, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const ComecandoCem = () => {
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
          <h1 className="text-4xl font-bold text-blue-900 mb-6">
            Começando com R$ 100
          </h1>
          
          <p className="text-lg text-gray-700 mb-8">
            Aprenda como dar os primeiros passos nos investimentos mesmo com pouco dinheiro.
          </p>

          {/* Introduction */}
          <div className="bg-green-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold text-green-800 mb-4">
              <DollarSign className="inline h-6 w-6 mr-2" />
              Sim, é possível começar com R$ 100!
            </h2>
            <p className="text-gray-700 mb-4">
              Muitas pessoas acreditam que precisam de muito dinheiro para começar a investir. 
              A verdade é que com apenas R$ 100 você já pode dar os primeiros passos e começar 
              a construir seu patrimônio.
            </p>
            <p className="text-gray-700">
              O importante não é o valor inicial, mas sim criar o hábito de investir regularmente 
              e aprender sobre o mercado financeiro.
            </p>
          </div>

          {/* Step by Step */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">Passo a Passo para Começar</h2>
            
            <div className="space-y-6">
              {/* Step 1 */}
              <div className="bg-blue-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-900 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">1</div>
                  <h3 className="text-xl font-semibold text-blue-900">Defina seu objetivo</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Antes de investir, saiba por que está fazendo isso:
                </p>
                <ul className="space-y-2 text-gray-700 ml-4">
                  <li>• Criar uma reserva de emergência</li>
                  <li>• Fazer o dinheiro render mais que a poupança</li>
                  <li>• Aprender sobre investimentos</li>
                  <li>• Começar a construir patrimônio</li>
                </ul>
              </div>

              {/* Step 2 */}
              <div className="bg-green-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">2</div>
                  <h3 className="text-xl font-semibold text-green-800">Abra uma conta em uma corretora</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Escolha uma corretora confiável e sem taxa de corretagem:
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white p-3 rounded border">
                    <h4 className="font-semibold text-gray-800">XP Investimentos</h4>
                    <p className="text-sm text-gray-600">Maior corretora do Brasil</p>
                  </div>
                  <div className="bg-white p-3 rounded border">
                    <h4 className="font-semibold text-gray-800">Rico</h4>
                    <p className="text-sm text-gray-600">Interface simples</p>
                  </div>
                  <div className="bg-white p-3 rounded border">
                    <h4 className="font-semibold text-gray-800">Clear</h4>
                    <p className="text-sm text-gray-600">Do grupo XP</p>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-yellow-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="bg-yellow-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">3</div>
                  <h3 className="text-xl font-semibold text-yellow-800">Escolha seu primeiro investimento</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Para iniciantes com R$ 100, recomendamos:
                </p>
                <div className="space-y-3">
                  <div className="bg-white p-4 rounded border-l-4 border-green-500">
                    <h4 className="font-semibold text-gray-800">1ª Opção: Tesouro Selic</h4>
                    <p className="text-sm text-gray-600">Valor mínimo: ~R$ 30 | Liquidez diária | Máxima segurança</p>
                  </div>
                  <div className="bg-white p-4 rounded border-l-4 border-blue-500">
                    <h4 className="font-semibold text-gray-800">2ª Opção: CDB do Nubank</h4>
                    <p className="text-sm text-gray-600">Valor mínimo: R$ 1 | 100% do CDI | Liquidez diária</p>
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="bg-purple-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-4">4</div>
                  <h3 className="text-xl font-semibold text-purple-800">Faça aportes regulares</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  O segredo está na constância. Mesmo que seja pouco, invista regularmente:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded">
                    <h4 className="font-semibold text-gray-800 mb-2">R$ 50/mês</h4>
                    <p className="text-sm text-gray-600">Em 1 ano: R$ 600 + rendimentos</p>
                  </div>
                  <div className="bg-white p-4 rounded">
                    <h4 className="font-semibold text-gray-800 mb-2">R$ 100/mês</h4>
                    <p className="text-sm text-gray-600">Em 1 ano: R$ 1.200 + rendimentos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Investment Options */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              <Target className="inline h-8 w-8 mr-3" />
              Melhores Opções para R$ 100
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-green-800 mb-4">Renda Fixa (Recomendado)</h3>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded">
                    <h4 className="font-semibold text-gray-800">Tesouro Selic</h4>
                    <p className="text-sm text-gray-600 mb-2">Acompanha a taxa Selic (atualmente ~13,75%)</p>
                    <p className="text-xs text-green-600">✓ Valor mínimo: R$ 30</p>
                    <p className="text-xs text-green-600">✓ Liquidez diária</p>
                    <p className="text-xs text-green-600">✓ Risco zero</p>
                  </div>
                  <div className="bg-white p-4 rounded">
                    <h4 className="font-semibold text-gray-800">CDB Liquidez Diária</h4>
                    <p className="text-sm text-gray-600 mb-2">100% do CDI (~13,65%)</p>
                    <p className="text-xs text-green-600">✓ Valor mínimo: R$ 1 (Nubank)</p>
                    <p className="text-xs text-green-600">✓ Garantia do FGC</p>
                    <p className="text-xs text-green-600">✓ Fácil de investir</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">Renda Variável (Futuro)</h3>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded">
                    <h4 className="font-semibold text-gray-800">Fundos de Índice (ETFs)</h4>
                    <p className="text-sm text-gray-600 mb-2">Diversificação automática</p>
                    <p className="text-xs text-blue-600">• BOVA11 (Ibovespa)</p>
                    <p className="text-xs text-blue-600">• IVVB11 (S&P 500)</p>
                    <p className="text-xs text-red-600">⚠ Maior risco</p>
                  </div>
                  <div className="bg-white p-4 rounded">
                    <h4 className="font-semibold text-gray-800">Ações Fracionárias</h4>
                    <p className="text-sm text-gray-600 mb-2">Compre pedaços de ações</p>
                    <p className="text-xs text-blue-600">• A partir de R$ 1</p>
                    <p className="text-xs text-blue-600">• Grandes empresas</p>
                    <p className="text-xs text-red-600">⚠ Só após estudar muito</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Simulation */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              <TrendingUp className="inline h-8 w-8 mr-3" />
              Simulação: R$ 100 Iniciais + R$ 100/mês
            </h2>
            
            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-800">1 Ano</h3>
                  <p className="text-2xl font-bold text-green-600">R$ 1.380</p>
                  <p className="text-sm text-gray-600">Investido: R$ 1.300</p>
                  <p className="text-sm text-gray-600">Rendimento: R$ 80</p>
                </div>
                <div className="text-center">
                  <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-800">3 Anos</h3>
                  <p className="text-2xl font-bold text-green-600">R$ 4.890</p>
                  <p className="text-sm text-gray-600">Investido: R$ 3.700</p>
                  <p className="text-sm text-gray-600">Rendimento: R$ 1.190</p>
                </div>
                <div className="text-center">
                  <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-800">5 Anos</h3>
                  <p className="text-2xl font-bold text-green-600">R$ 9.850</p>
                  <p className="text-sm text-gray-600">Investido: R$ 6.100</p>
                  <p className="text-sm text-gray-600">Rendimento: R$ 3.750</p>
                </div>
              </div>
              <p className="text-center text-sm text-gray-600 mt-4">
                *Simulação considerando 12% ao ano (Tesouro Selic atual)
              </p>
            </div>
          </div>

          {/* Common Mistakes */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              <AlertCircle className="inline h-8 w-8 mr-3" />
              Erros Comuns de Quem Está Começando
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-red-600">❌ O que NÃO fazer:</h3>
                <div className="space-y-3">
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-red-800">Investir dinheiro que vai precisar</h4>
                    <p className="text-sm text-gray-700">Só invista dinheiro que não vai usar nos próximos meses</p>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-red-800">Começar com renda variável</h4>
                    <p className="text-sm text-gray-700">Ações são para quem já tem experiência e reserva</p>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-red-800">Seguir "dicas" de redes sociais</h4>
                    <p className="text-sm text-gray-700">Estude antes de investir em qualquer coisa</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-green-600">✅ O que fazer:</h3>
                <div className="space-y-3">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-800">Comece devagar e simples</h4>
                    <p className="text-sm text-gray-700">Tesouro Selic é perfeito para começar</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-800">Seja constante</h4>
                    <p className="text-sm text-gray-700">R$ 50/mês é melhor que R$ 600 uma vez por ano</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-800">Estude sempre</h4>
                    <p className="text-sm text-gray-700">Leia, assista vídeos e aprenda sobre investimentos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Plan */}
          <div className="bg-blue-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">🎯 Seu Plano de Ação</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <input type="checkbox" className="mr-3" />
                <span className="text-gray-700">Definir objetivo para os R$ 100</span>
              </div>
              <div className="flex items-center">
                <input type="checkbox" className="mr-3" />
                <span className="text-gray-700">Abrir conta em uma corretora</span>
              </div>
              <div className="flex items-center">
                <input type="checkbox" className="mr-3" />
                <span className="text-gray-700">Fazer primeiro investimento no Tesouro Selic</span>
              </div>
              <div className="flex items-center">
                <input type="checkbox" className="mr-3" />
                <span className="text-gray-700">Programar aporte mensal automático</span>
              </div>
              <div className="flex items-center">
                <input type="checkbox" className="mr-3" />
                <span className="text-gray-700">Estudar sobre outros investimentos</span>
              </div>
            </div>
          </div>

          {/* Final Message */}
          <div className="bg-gradient-to-r from-green-100 to-blue-100 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">💪 Lembre-se:</h3>
            <p className="text-gray-700 mb-4">
              Todo grande investidor começou com pouco dinheiro. O Warren Buffett comprou sua primeira ação aos 11 anos 
              com apenas US$ 38. O importante é começar!
            </p>
            <p className="text-gray-700">
              Seus R$ 100 de hoje podem ser o início de uma jornada que mudará sua vida financeira. 
              O tempo é seu maior aliado nos investimentos.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <Link 
              to="/ferramentas" 
              className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors mr-4"
            >
              Simular Investimento
            </Link>
            <Link 
              to="/conteudo" 
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Ver Mais Conteúdos
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ComecandoCem;

