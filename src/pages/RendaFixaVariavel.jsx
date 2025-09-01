import React from 'react';
import { ArrowLeft, TrendingUp, Shield, DollarSign, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';

const RendaFixaVariavel = () => {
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
            O que são Renda Fixa e Variável?
          </h1>
          
          <p className="text-lg text-gray-700 mb-8">
            Entenda as diferenças fundamentais entre os tipos de investimento e qual é o melhor para seu perfil.
          </p>

          {/* Renda Fixa Section */}
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <Shield className="h-8 w-8 text-green-600 mr-3" />
              <h2 className="text-3xl font-bold text-blue-900">Renda Fixa</h2>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-green-800 mb-3">O que é?</h3>
              <p className="text-gray-700 mb-4">
                Na renda fixa, você empresta dinheiro para uma instituição (banco, governo ou empresa) 
                e recebe uma remuneração previamente acordada. É como se você fosse o "banco" emprestando dinheiro.
              </p>
            </div>

            <h3 className="text-xl font-semibold text-blue-900 mb-4">Características da Renda Fixa:</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <DollarSign className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Previsibilidade:</strong> Você sabe quanto vai receber no vencimento
                </span>
              </li>
              <li className="flex items-start">
                <Shield className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Menor risco:</strong> Especialmente títulos públicos (Tesouro Direto)
                </span>
              </li>
              <li className="flex items-start">
                <TrendingUp className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Rentabilidade moderada:</strong> Geralmente supera a poupança
                </span>
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-blue-900 mb-4">Principais tipos:</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Tesouro Direto</h4>
                <p className="text-sm text-gray-700">Títulos do governo brasileiro. Muito seguros e acessíveis.</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">CDB</h4>
                <p className="text-sm text-gray-700">Certificado de Depósito Bancário. Empréstimo para bancos.</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">LCI/LCA</h4>
                <p className="text-sm text-gray-700">Isentos de IR. Ligados ao setor imobiliário e agronegócio.</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Debêntures</h4>
                <p className="text-sm text-gray-700">Títulos de empresas privadas. Maior risco, maior retorno.</p>
              </div>
            </div>
          </div>

          {/* Renda Variável Section */}
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <BarChart3 className="h-8 w-8 text-blue-600 mr-3" />
              <h2 className="text-3xl font-bold text-blue-900">Renda Variável</h2>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">O que é?</h3>
              <p className="text-gray-700 mb-4">
                Na renda variável, você se torna sócio de empresas ou investe em ativos cujo valor 
                oscila conforme o mercado. O retorno não é garantido e pode variar muito.
              </p>
            </div>

            <h3 className="text-xl font-semibold text-blue-900 mb-4">Características da Renda Variável:</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <BarChart3 className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Volatilidade:</strong> Os preços sobem e descem constantemente
                </span>
              </li>
              <li className="flex items-start">
                <TrendingUp className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Potencial de ganhos maiores:</strong> Especialmente no longo prazo
                </span>
              </li>
              <li className="flex items-start">
                <DollarSign className="h-5 w-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Dividendos:</strong> Algumas ações pagam uma "renda" periódica
                </span>
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-blue-900 mb-4">Principais tipos:</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Ações</h4>
                <p className="text-sm text-gray-700">Participação no capital de empresas listadas na bolsa.</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Fundos Imobiliários (FIIs)</h4>
                <p className="text-sm text-gray-700">Investimento em imóveis comerciais com distribuição mensal.</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">ETFs</h4>
                <p className="text-sm text-gray-700">Fundos que replicam índices como Ibovespa ou S&P 500.</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">Criptomoedas</h4>
                <p className="text-sm text-gray-700">Moedas digitais como Bitcoin. Muito voláteis.</p>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">Comparação Rápida</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 p-3 text-left">Aspecto</th>
                    <th className="border border-gray-300 p-3 text-center">Renda Fixa</th>
                    <th className="border border-gray-300 p-3 text-center">Renda Variável</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 p-3 font-semibold">Risco</td>
                    <td className="border border-gray-300 p-3 text-center text-green-600">Baixo a Médio</td>
                    <td className="border border-gray-300 p-3 text-center text-red-600">Médio a Alto</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-3 font-semibold">Retorno</td>
                    <td className="border border-gray-300 p-3 text-center">Previsível</td>
                    <td className="border border-gray-300 p-3 text-center">Imprevisível</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3 font-semibold">Liquidez</td>
                    <td className="border border-gray-300 p-3 text-center">Varia</td>
                    <td className="border border-gray-300 p-3 text-center">Geralmente Alta</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-3 font-semibold">Prazo Ideal</td>
                    <td className="border border-gray-300 p-3 text-center">Curto a Médio</td>
                    <td className="border border-gray-300 p-3 text-center">Longo</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-yellow-800 mb-4">💡 Dica do InvStart</h3>
            <p className="text-gray-700 mb-4">
              <strong>Para iniciantes:</strong> Comece com renda fixa para criar uma reserva de emergência 
              e se familiarizar com investimentos. Depois, gradualmente, adicione renda variável à sua carteira.
            </p>
            <p className="text-gray-700">
              <strong>Diversificação é fundamental:</strong> A maioria dos investidores experientes 
              tem uma combinação de ambos os tipos em suas carteiras.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <Link 
              to="/conteudo" 
              className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
            >
              Ver Mais Conteúdos
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RendaFixaVariavel;

