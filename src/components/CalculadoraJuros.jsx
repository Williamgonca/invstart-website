import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { TrendingUp, DollarSign, Calendar, Target, BarChart3 } from 'lucide-react';

const CalculadoraJuros = () => {
  const [valorInicial, setValorInicial] = useState(1000);
  const [aportesMensais, setAportesMensais] = useState(200);
  const [taxaJuros, setTaxaJuros] = useState(12);
  const [periodo, setPeriodo] = useState(60);
  const [tipoCalculo, setTipoCalculo] = useState('mensal');
  const [showResult, setShowResult] = useState(false);
  const [showComparison, setShowComparison] = useState(false);

  const calculateCompoundInterest = () => {
    let monthlyRate, months;
    
    if (tipoCalculo === 'mensal') {
      monthlyRate = taxaJuros / 100;
      months = periodo;
    } else {
      monthlyRate = taxaJuros / 100 / 12;
      months = periodo * 12;
    }

    // Valor futuro do investimento inicial
    const futureValueInitial = valorInicial * Math.pow(1 + monthlyRate, months);

    // Valor futuro dos aportes mensais
    let futureValueMonthly = 0;
    if (aportesMensais > 0) {
      futureValueMonthly = aportesMensais * (Math.pow(1 + monthlyRate, months) - 1) / monthlyRate;
    }

    const totalInvested = valorInicial + (aportesMensais * months);
    const totalFutureValue = futureValueInitial + futureValueMonthly;
    const totalReturn = totalFutureValue - totalInvested;

    // Cálculo com juros simples para comparação
    const simpleInterestTotal = valorInicial * (1 + (monthlyRate * months)) + 
      (aportesMensais * months * (1 + (monthlyRate * months / 2)));
    const simpleInterestReturn = simpleInterestTotal - totalInvested;

    const difference = totalReturn - simpleInterestReturn;

    return {
      totalInvested,
      totalFutureValue,
      totalReturn,
      simpleInterestTotal,
      simpleInterestReturn,
      difference,
      months,
      monthlyRate: monthlyRate * 100
    };
  };

  const generateYearlyBreakdown = () => {
    const result = calculateCompoundInterest();
    const breakdown = [];
    let currentValue = valorInicial;
    let totalInvested = valorInicial;
    
    const monthlyRate = tipoCalculo === 'mensal' ? taxaJuros / 100 : taxaJuros / 100 / 12;
    const totalMonths = tipoCalculo === 'mensal' ? periodo : periodo * 12;
    
    for (let year = 1; year <= Math.ceil(totalMonths / 12); year++) {
      const monthsInYear = Math.min(12, totalMonths - (year - 1) * 12);
      
      // Aplicar juros compostos mês a mês
      for (let month = 1; month <= monthsInYear; month++) {
        currentValue = currentValue * (1 + monthlyRate) + aportesMensais;
        totalInvested += aportesMensais;
      }
      
      breakdown.push({
        year,
        totalInvested,
        currentValue,
        return: currentValue - totalInvested
      });
    }
    
    return breakdown;
  };

  const result = showResult ? calculateCompoundInterest() : null;
  const breakdown = showResult ? generateYearlyBreakdown() : [];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
        <h1 className="text-3xl font-bold text-blue-900 mb-2">
          Calculadora de Juros Compostos
        </h1>
        <p className="text-gray-600">
          Descubra o poder dos juros compostos e veja como seu dinheiro pode crescer exponencialmente
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Formulário */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <DollarSign className="h-5 w-5 mr-2" />
              Parâmetros do Cálculo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Valor Inicial (R$)
              </label>
              <input
                type="number"
                value={valorInicial}
                onChange={(e) => setValorInicial(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                min="0"
                step="50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Taxa
              </label>
              <select
                value={tipoCalculo}
                onChange={(e) => setTipoCalculo(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="mensal">Taxa Mensal</option>
                <option value="anual">Taxa Anual</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Taxa de Juros ({tipoCalculo === 'mensal' ? '% ao mês' : '% ao ano'})
              </label>
              <input
                type="number"
                value={taxaJuros}
                onChange={(e) => setTaxaJuros(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                min="0"
                step="0.1"
                max="50"
              />
              <p className="text-sm text-gray-500 mt-1">
                {tipoCalculo === 'mensal' 
                  ? `Equivale a aproximadamente ${(taxaJuros * 12).toFixed(1)}% ao ano`
                  : `Equivale a aproximadamente ${(taxaJuros / 12).toFixed(2)}% ao mês`
                }
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Período ({tipoCalculo === 'mensal' ? 'meses' : 'anos'})
              </label>
              <input
                type="number"
                value={periodo}
                onChange={(e) => setPeriodo(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                min="1"
                max={tipoCalculo === 'mensal' ? 600 : 50}
              />
              <p className="text-sm text-gray-500 mt-1">
                {tipoCalculo === 'mensal' 
                  ? `${Math.floor(periodo / 12)} anos e ${periodo % 12} meses`
                  : `${periodo * 12} meses`
                }
              </p>
            </div>

            <div className="space-y-3">
              <Button 
                onClick={() => setShowResult(true)}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                Calcular Juros Compostos
              </Button>
              
              {showResult && (
                <Button 
                  onClick={() => setShowComparison(!showComparison)}
                  variant="outline"
                  className="w-full"
                >
                  {showComparison ? 'Ocultar' : 'Ver'} Evolução Anual
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Resultado */}
        <div className="space-y-6">
          {showResult && result && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Resultado da Simulação
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Total Investido:</span>
                        <p className="font-bold text-lg">{formatCurrency(result.totalInvested)}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Valor Final:</span>
                        <p className="font-bold text-lg text-green-600">{formatCurrency(result.totalFutureValue)}</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-green-300">
                      <div className="text-center">
                        <span className="text-gray-600">Rendimento Total:</span>
                        <p className="font-bold text-2xl text-green-700">{formatCurrency(result.totalReturn)}</p>
                        <p className="text-sm text-gray-600">
                          {((result.totalReturn / result.totalInvested) * 100).toFixed(1)}% de rentabilidade
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Comparação Juros Simples vs Compostos */}
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-3">💡 Poder dos Juros Compostos</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Com juros simples:</span>
                        <span className="font-semibold">{formatCurrency(result.simpleInterestTotal)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Com juros compostos:</span>
                        <span className="font-semibold text-green-600">{formatCurrency(result.totalFutureValue)}</span>
                      </div>
                      <div className="flex justify-between border-t pt-2">
                        <span className="font-semibold">Diferença:</span>
                        <span className="font-bold text-green-700">{formatCurrency(result.difference)}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mt-2">
                      Os juros compostos rendem {formatCurrency(result.difference)} a mais!
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Evolução Anual */}
          {showResult && showComparison && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  Evolução Anual
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {breakdown.map((item, index) => (
                    <div key={index} className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">Ano {item.year}</span>
                        <span className="text-green-600 font-bold">
                          {formatCurrency(item.currentValue)}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        <span>Investido: {formatCurrency(item.totalInvested)}</span>
                        <span className="ml-4">Rendimento: {formatCurrency(item.return)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Exemplos Práticos */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>📊 Exemplos Práticos do Poder dos Juros Compostos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <h4 className="font-semibold text-yellow-900 mb-2">Exemplo 1: Jovem Investidor</h4>
              <div className="text-sm space-y-1">
                <p><strong>Idade:</strong> 25 anos</p>
                <p><strong>Investimento:</strong> R$ 200/mês</p>
                <p><strong>Taxa:</strong> 10% ao ano</p>
                <p><strong>Período:</strong> 40 anos</p>
                <p className="text-green-700 font-semibold mt-2">
                  Resultado: R$ 1.062.000
                </p>
                <p className="text-xs text-gray-600">
                  Investiu apenas R$ 96.000 ao longo da vida
                </p>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-2">Exemplo 2: Investidor Tardio</h4>
              <div className="text-sm space-y-1">
                <p><strong>Idade:</strong> 45 anos</p>
                <p><strong>Investimento:</strong> R$ 500/mês</p>
                <p><strong>Taxa:</strong> 10% ao ano</p>
                <p><strong>Período:</strong> 20 anos</p>
                <p className="text-green-700 font-semibold mt-2">
                  Resultado: R$ 382.000
                </p>
                <p className="text-xs text-gray-600">
                  Investiu R$ 120.000 ao longo de 20 anos
                </p>
              </div>
            </div>

            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-semibold text-green-900 mb-2">Lição Importante</h4>
              <div className="text-sm space-y-1">
                <p>O jovem investiu <strong>menos dinheiro</strong> (R$ 96k vs R$ 120k)</p>
                <p>Mas teve <strong>muito mais tempo</strong> (40 vs 20 anos)</p>
                <p className="text-green-700 font-semibold mt-2">
                  Resultado: 2,8x mais dinheiro!
                </p>
                <p className="text-xs text-gray-600">
                  Tempo é o maior aliado dos investimentos
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dicas */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>💡 Dicas para Maximizar os Juros Compostos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="font-semibold mb-2">Como Potencializar:</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• <strong>Comece cedo:</strong> Tempo é o fator mais importante</li>
                <li>• <strong>Seja consistente:</strong> Aportes regulares fazem diferença</li>
                <li>• <strong>Reinvista os rendimentos:</strong> Não gaste os juros</li>
                <li>• <strong>Busque boas taxas:</strong> Cada % a mais importa muito</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Erros Comuns:</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• <strong>Adiar o início:</strong> "Vou começar no próximo mês"</li>
                <li>• <strong>Resgatar cedo:</strong> Quebrar o ciclo de composição</li>
                <li>• <strong>Ser impaciente:</strong> Querer resultados imediatos</li>
                <li>• <strong>Não diversificar:</strong> Concentrar tudo em um lugar</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CalculadoraJuros;

