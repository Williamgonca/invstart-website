import React from 'react';
import { ArrowLeft, Shield, Building, Calculator, CheckCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const TesouroCDB = () => {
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
            Tesouro Direto ou CDB?
          </h1>
          
          <p className="text-lg text-gray-700 mb-8">
            Compare as principais opções de renda fixa e descubra qual oferece melhor rentabilidade para você.
          </p>

          {/* Tesouro Direto Section */}
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <Shield className="h-8 w-8 text-green-600 mr-3" />
              <h2 className="text-3xl font-bold text-blue-900">Tesouro Direto</h2>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-green-800 mb-3">O que é?</h3>
              <p className="text-gray-700 mb-4">
                O Tesouro Direto é um programa do governo federal que permite a compra de títulos públicos 
                por pessoas físicas. Quando você investe no Tesouro, está emprestando dinheiro para o governo brasileiro.
              </p>
            </div>

            <h3 className="text-xl font-semibold text-blue-900 mb-4">Tipos de Títulos do Tesouro:</h3>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Tesouro Selic</h4>
                <p className="text-sm text-gray-700 mb-2">Rentabilidade acompanha a taxa Selic</p>
                <p className="text-xs text-gray-600">Ideal para reserva de emergência</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Tesouro Prefixado</h4>
                <p className="text-sm text-gray-700 mb-2">Taxa fixa definida na compra</p>
                <p className="text-xs text-gray-600">Bom quando Selic está em queda</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Tesouro IPCA+</h4>
                <p className="text-sm text-gray-700 mb-2">IPCA + taxa fixa</p>
                <p className="text-xs text-gray-600">Protege da inflação</p>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-blue-900 mb-4">Vantagens do Tesouro Direto:</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Máxima segurança:</strong> Garantido pelo governo federal
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Baixo valor mínimo:</strong> A partir de R$ 30
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Liquidez diária:</strong> Pode resgatar a qualquer momento
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Transparência:</strong> Preços atualizados diariamente
                </span>
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-blue-900 mb-4">Desvantagens:</h3>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <XCircle className="h-5 w-5 text-red-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Imposto de Renda:</strong> Tabela regressiva (22,5% a 15%)
                </span>
              </li>
              <li className="flex items-start">
                <XCircle className="h-5 w-5 text-red-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>IOF:</strong> Para resgates em menos de 30 dias
                </span>
              </li>
            </ul>
          </div>

          {/* CDB Section */}
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <Building className="h-8 w-8 text-blue-600 mr-3" />
              <h2 className="text-3xl font-bold text-blue-900">CDB (Certificado de Depósito Bancário)</h2>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">O que é?</h3>
              <p className="text-gray-700 mb-4">
                O CDB é um título de renda fixa emitido por bancos. Quando você investe em CDB, 
                está emprestando dinheiro para o banco, que te paga juros por isso.
              </p>
            </div>

            <h3 className="text-xl font-semibold text-blue-900 mb-4">Tipos de CDB:</h3>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">CDB Prefixado</h4>
                <p className="text-sm text-gray-700 mb-2">Taxa fixa (ex: 12% ao ano)</p>
                <p className="text-xs text-gray-600">Você sabe exatamente quanto vai receber</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">CDB Pós-fixado</h4>
                <p className="text-sm text-gray-700 mb-2">Atrelado ao CDI (ex: 110% do CDI)</p>
                <p className="text-xs text-gray-600">Mais comum no mercado</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h4 className="font-semibold text-green-900 mb-2">CDB Híbrido</h4>
                <p className="text-sm text-gray-700 mb-2">IPCA + taxa fixa</p>
                <p className="text-xs text-gray-600">Protege da inflação</p>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-blue-900 mb-4">Vantagens do CDB:</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Garantia do FGC:</strong> Até R$ 250.000 por CPF por instituição
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Rentabilidade atrativa:</strong> Pode superar o Tesouro Direto
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Variedade:</strong> Muitas opções de bancos e prazos
                </span>
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-blue-900 mb-4">Desvantagens:</h3>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <XCircle className="h-5 w-5 text-red-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Liquidez limitada:</strong> Muitos têm carência ou penalidades
                </span>
              </li>
              <li className="flex items-start">
                <XCircle className="h-5 w-5 text-red-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Risco de crédito:</strong> Depende da solidez do banco emissor
                </span>
              </li>
              <li className="flex items-start">
                <XCircle className="h-5 w-5 text-red-600 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-700">
                  <strong>Tributação:</strong> Mesmo IR do Tesouro Direto
                </span>
              </li>
            </ul>
          </div>

          {/* Comparison Table */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              <Calculator className="inline h-8 w-8 mr-3" />
              Comparação Detalhada
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 p-3 text-left">Critério</th>
                    <th className="border border-gray-300 p-3 text-center">Tesouro Direto</th>
                    <th className="border border-gray-300 p-3 text-center">CDB</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 p-3 font-semibold">Segurança</td>
                    <td className="border border-gray-300 p-3 text-center text-green-600">★★★★★</td>
                    <td className="border border-gray-300 p-3 text-center text-green-600">★★★★☆</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-3 font-semibold">Valor Mínimo</td>
                    <td className="border border-gray-300 p-3 text-center">A partir de R$ 30</td>
                    <td className="border border-gray-300 p-3 text-center">Varia (R$ 100 a R$ 5.000)</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3 font-semibold">Liquidez</td>
                    <td className="border border-gray-300 p-3 text-center text-green-600">Diária</td>
                    <td className="border border-gray-300 p-3 text-center text-yellow-600">Varia</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-3 font-semibold">Rentabilidade</td>
                    <td className="border border-gray-300 p-3 text-center">Selic, Prefixado, IPCA+</td>
                    <td className="border border-gray-300 p-3 text-center">Pode ser maior</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3 font-semibold">Tributação</td>
                    <td className="border border-gray-300 p-3 text-center">IR regressivo</td>
                    <td className="border border-gray-300 p-3 text-center">IR regressivo</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Decision Guide */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">Qual Escolher?</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-green-800 mb-4">Escolha Tesouro Direto se:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Você é iniciante em investimentos</li>
                  <li>• Quer máxima segurança</li>
                  <li>• Precisa de liquidez diária</li>
                  <li>• Tem pouco dinheiro para começar</li>
                  <li>• Quer simplicidade e transparência</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">Escolha CDB se:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Busca rentabilidade maior</li>
                  <li>• Pode deixar o dinheiro parado por mais tempo</li>
                  <li>• Tem mais de R$ 1.000 para investir</li>
                  <li>• Conhece bem o banco emissor</li>
                  <li>• Quer diversificar além dos títulos públicos</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Example Calculation */}
          <div className="bg-yellow-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-yellow-800 mb-4">💰 Exemplo Prático</h3>
            <p className="text-gray-700 mb-4">
              <strong>Investimento:</strong> R$ 10.000 por 2 anos
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-green-800">Tesouro Selic (13,75% a.a.)</h4>
                <p className="text-gray-700">Valor final: R$ 12.938 (líquido de IR)</p>
              </div>
              <div>
                <h4 className="font-semibold text-blue-800">CDB 110% CDI (15,13% a.a.)</h4>
                <p className="text-gray-700">Valor final: R$ 13.421 (líquido de IR)</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              *Valores aproximados, considerando IR de 15% e taxas atuais do mercado
            </p>
          </div>

          {/* Final Recommendation */}
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">🎯 Recomendação InvStart</h3>
            <p className="text-gray-700 mb-4">
              <strong>Para iniciantes:</strong> Comece com Tesouro Selic para sua reserva de emergência. 
              É seguro, líquido e você se familiariza com investimentos.
            </p>
            <p className="text-gray-700">
              <strong>Depois de ganhar experiência:</strong> Diversifique com CDBs de bancos sólidos 
              que ofereçam rentabilidade acima de 100% do CDI para prazos que você consegue manter.
            </p>
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <Link 
              to="/ferramentas" 
              className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors mr-4"
            >
              Usar Simulador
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

export default TesouroCDB;

