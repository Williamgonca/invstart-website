import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Calculator, TrendingUp, DollarSign, Calendar } from 'lucide-react';

const SimuladorRendaFixa = () => {
  const [valorInicial, setValorInicial] = useState(1000);
  const [aportesMensais, setAportesMensais] = useState(200);
  const [periodo, setPeriodo] = useState(12);
  const [tipoInvestimento, setTipoInvestimento] = useState('tesouro-selic');
  const [showResult, setShowResult] = useState(false);

  const investmentTypes = {
    'tesouro-selic': {
      name: 'Tesouro Selic',
      rate: 13.75,
      description: 'Acompanha a taxa Selic',
      risk: 'Muito Baixo',
      liquidity: 'Diária'
    },
    'tesouro-prefixado': {
      name: 'Tesouro Prefixado',
      rate: 12.5,
      description: 'Taxa fixa até o vencimento',
      risk: 'Baixo',
      liquidity: 'No vencimento'
    },
    'tesouro-ipca': {
      name: 'Tesouro IPCA+',
      rate: 6.5,
      description: 'IPCA + taxa fixa (proteção inflação)',
      risk: 'Baixo',
      liquidity: 'No vencimento'
    },
    'cdb-100': {
      name: 'CDB 100% CDI',
      rate: 13.65,
      description: 'Acompanha 100% do CDI',
      risk: 'Baixo',
      liquidity: 'Varia'
    },
    'cdb-110': {
      name: 'CDB 110% CDI',
      rate: 15.02,
      description: 'Rende 110% do CDI',
      risk: 'Baixo',
      liquidity: 'Varia'
    },
    'lci-lca': {
      name: 'LCI/LCA',
      rate: 12.0,
      description: 'Isento de IR para pessoa física',
      risk: 'Baixo',
      liquidity: 'Carência 90 dias'
    }
  };

  const calculateInvestment = () => {
    const investment = investmentTypes[tipoInvestimento];
    const monthlyRate = investment.rate / 100 / 12;
    const months = periodo;

    // Valor futuro do investimento inicial
    const futureValueInitial = valorInicial * Math.pow(1 + monthlyRate, months);

    // Valor futuro dos aportes mensais (série de pagamentos)
    let futureValueMonthly = 0;
    if (aportesMensais > 0) {
      futureValueMonthly = aportesMensais * (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
    }

    const totalInvested = valorInicial + (aportesMensais * months);
    const totalFutureValue = futureValueInitial + futureValueMonthly;
    const totalReturn = totalFutureValue - totalInvested;
    const returnPercentage = (totalReturn / totalInvested) * 100;

    // Cálculo do IR (tabela regressiva)
    let irRate = 0.225; // 22.5% para até 180 dias
    if (months > 6) irRate = 0.20; // 20% de 181 a 360 dias
    if (months > 12) irRate = 0.175; // 17.5% de 361 a 720 dias
    if (months > 24) irRate = 0.15; // 15% acima de 720 dias

    const irAmount = totalReturn * irRate;
    const netReturn = totalReturn - irAmount;
    const netFutureValue = totalFutureValue - irAmount;

    return {
      totalInvested,
      totalFutureValue,
      totalReturn,
      returnPercentage,
      irAmount,
      netReturn,
      netFutureValue,
      irRate: irRate * 100,
      investment
    };
  };

  const result = showResult ? calculateInvestment() : null;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <Calculator className="h-12 w-12 text-blue-600 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-blue-900 mb-2">
          Simulador de Renda Fixa
        </h1>
        <p className="text-gray-600">
          Simule seus investimentos em Tesouro Direto, CDB e outros produtos de renda fixa
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Formulário */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <DollarSign className="h-5 w-5 mr-2" />
              Dados do Investimento
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Investimento
              </label>
              <select
                value={tipoInvestimento}
                onChange={(e) => setTipoInvestimento(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {Object.entries(investmentTypes).map(([key, investment]) => (
                  <option key={key} value={key}>
                    {investment.name} - {investment.rate}% a.a.
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Valor Inicial (R$)
              </label>
              <input
                type="number"
                value={valorInicial}
                onChange={(e) => setValorInicial(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="0"
                step="100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Aportes Mensais (R$)
              </label>
              <input
                type="number"
                value={aportesMensais}
                onChange={(e) => setAportesMensais(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="0"
                step="50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Período (meses)
              </label>
              <input
                type="number"
                value={periodo}
                onChange={(e) => setPeriodo(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="1"
                max="360"
              />
              <p className="text-sm text-gray-500 mt-1">
                {Math.floor(periodo / 12)} anos e {periodo % 12} meses
              </p>
            </div>

            <Button 
              onClick={() => setShowResult(true)}
              className="w-full bg-blue-900 hover:bg-blue-800"
            >
              Calcular Investimento
            </Button>
          </CardContent>
        </Card>

        {/* Informações do Investimento Selecionado */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2" />
              {investmentTypes[tipoInvestimento].name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">Características</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rentabilidade:</span>
                    <span className="font-semibold">{investmentTypes[tipoInvestimento].rate}% a.a.</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Risco:</span>
                    <span className="font-semibold">{investmentTypes[tipoInvestimento].risk}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Liquidez:</span>
                    <span className="font-semibold">{investmentTypes[tipoInvestimento].liquidity}</span>
                  </div>
                </div>
                <p className="text-gray-700 mt-3 text-sm">
                  {investmentTypes[tipoInvestimento].description}
                </p>
              </div>

              {/* Resultado da Simulação */}
              {showResult && result && (
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <h3 className="font-semibold text-green-900 mb-3">Resultado da Simulação</h3>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Total Investido:</span>
                        <p className="font-bold text-lg">{formatCurrency(result.totalInvested)}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Valor Bruto:</span>
                        <p className="font-bold text-lg text-blue-600">{formatCurrency(result.totalFutureValue)}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Rendimento Bruto:</span>
                        <p className="font-bold text-green-600">{formatCurrency(result.totalReturn)}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">IR ({result.irRate}%):</span>
                        <p className="font-bold text-red-600">-{formatCurrency(result.irAmount)}</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-green-300">
                      <div className="text-center">
                        <span className="text-gray-600">Valor Líquido Final:</span>
                        <p className="font-bold text-2xl text-green-700">{formatCurrency(result.netFutureValue)}</p>
                        <p className="text-sm text-gray-600">
                          Rendimento líquido: {formatCurrency(result.netReturn)} ({result.returnPercentage.toFixed(2)}%)
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Comparação com Poupança */}
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold text-yellow-900 mb-2">💡 Comparação com a Poupança</h4>
                    <div className="text-sm">
                      {(() => {
                        const poupancaRate = 0.005; // 0.5% ao mês
                        const poupancaFutureValue = valorInicial * Math.pow(1 + poupancaRate, periodo) + 
                          (aportesMensais > 0 ? aportesMensais * (Math.pow(1 + poupancaRate, periodo) - 1) / poupancaRate : 0);
                        const difference = result.netFutureValue - poupancaFutureValue;
                        
                        return (
                          <div>
                            <p>Na poupança você teria: <strong>{formatCurrency(poupancaFutureValue)}</strong></p>
                            <p className="text-green-700 font-semibold">
                              Você ganha {formatCurrency(difference)} a mais com este investimento!
                            </p>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Informações Importantes */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>⚠️ Informações Importantes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="font-semibold mb-2">Sobre a Simulação:</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Valores são estimativas baseadas nas taxas atuais</li>
                <li>• Não considera variações nas taxas de juros</li>
                <li>• IR calculado pela tabela regressiva atual</li>
                <li>• Para LCI/LCA, não há cobrança de IR</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Dicas Importantes:</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Diversifique seus investimentos</li>
                <li>• Mantenha uma reserva de emergência</li>
                <li>• Considere seu perfil de risco</li>
                <li>• Revise periodicamente sua carteira</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SimuladorRendaFixa;

