import React, { useState } from 'react';
import { ArrowLeft, User, Target, TrendingUp, Shield, AlertCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const PerfilInvestidor = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      id: 1,
      question: "Qual é a sua idade?",
      options: [
        { text: "Até 25 anos", score: 3 },
        { text: "26 a 35 anos", score: 3 },
        { text: "36 a 50 anos", score: 2 },
        { text: "51 a 65 anos", score: 1 },
        { text: "Mais de 65 anos", score: 0 }
      ]
    },
    {
      id: 2,
      question: "Qual é o seu nível de conhecimento sobre investimentos?",
      options: [
        { text: "Nenhum conhecimento", score: 0 },
        { text: "Conhecimento básico", score: 1 },
        { text: "Conhecimento intermediário", score: 2 },
        { text: "Conhecimento avançado", score: 3 }
      ]
    },
    {
      id: 3,
      question: "Qual é o seu objetivo principal ao investir?",
      options: [
        { text: "Preservar o capital (não perder dinheiro)", score: 0 },
        { text: "Ganhar mais que a poupança com segurança", score: 1 },
        { text: "Equilibrar segurança e rentabilidade", score: 2 },
        { text: "Buscar alta rentabilidade, aceito mais risco", score: 3 }
      ]
    },
    {
      id: 4,
      question: "Por quanto tempo você pretende manter o dinheiro investido?",
      options: [
        { text: "Menos de 1 ano", score: 0 },
        { text: "1 a 3 anos", score: 1 },
        { text: "3 a 10 anos", score: 2 },
        { text: "Mais de 10 anos", score: 3 }
      ]
    },
    {
      id: 5,
      question: "Como você reagiria se seus investimentos perdessem 20% do valor em um mês?",
      options: [
        { text: "Venderia tudo imediatamente", score: 0 },
        { text: "Ficaria muito preocupado e consideraria vender", score: 1 },
        { text: "Ficaria preocupado, mas manteria os investimentos", score: 2 },
        { text: "Veria como oportunidade para comprar mais", score: 3 }
      ]
    },
    {
      id: 6,
      question: "Qual percentual da sua renda você pode investir mensalmente?",
      options: [
        { text: "Até 5%", score: 0 },
        { text: "5% a 10%", score: 1 },
        { text: "10% a 20%", score: 2 },
        { text: "Mais de 20%", score: 3 }
      ]
    }
  ];

  const handleAnswer = (score) => {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  };

  const getTotalScore = () => {
    return answers.reduce((total, score) => total + score, 0);
  };

  const getProfile = () => {
    const score = getTotalScore();
    if (score <= 6) return 'conservador';
    if (score <= 12) return 'moderado';
    return 'arrojado';
  };

  const profileData = {
    conservador: {
      title: 'Perfil Conservador',
      color: 'green',
      description: 'Você prioriza a segurança e preservação do capital.',
      characteristics: [
        'Baixa tolerância ao risco',
        'Prefere investimentos previsíveis',
        'Foco na preservação do capital',
        'Aceita rentabilidade menor por mais segurança'
      ],
      investments: [
        'Tesouro Direto (Selic e Prefixado)',
        'CDB com garantia do FGC',
        'LCI e LCA',
        'Poupança (apenas para emergência)',
        'Fundos de Renda Fixa conservadores'
      ],
      allocation: 'Sugestão: 80-90% Renda Fixa, 10-20% Renda Variável'
    },
    moderado: {
      title: 'Perfil Moderado',
      color: 'yellow',
      description: 'Você busca equilibrio entre segurança e rentabilidade.',
      characteristics: [
        'Tolerância média ao risco',
        'Busca diversificação',
        'Aceita oscilações moderadas',
        'Foco no médio e longo prazo'
      ],
      investments: [
        'Tesouro IPCA+ (proteção inflação)',
        'CDB de bancos médios',
        'Fundos Multimercado',
        'ETFs de índices amplos',
        'Algumas ações de empresas sólidas'
      ],
      allocation: 'Sugestão: 60-70% Renda Fixa, 30-40% Renda Variável'
    },
    arrojado: {
      title: 'Perfil Arrojado',
      color: 'red',
      description: 'Você aceita riscos maiores em busca de rentabilidade superior.',
      characteristics: [
        'Alta tolerância ao risco',
        'Foco no longo prazo',
        'Aceita volatilidade',
        'Busca rentabilidade acima da média'
      ],
      investments: [
        'Ações de diversos setores',
        'Fundos Imobiliários (FIIs)',
        'ETFs internacionais',
        'Fundos de Ações',
        'Investimentos alternativos'
      ],
      allocation: 'Sugestão: 30-40% Renda Fixa, 60-70% Renda Variável'
    }
  };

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
            <User className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-blue-900 mb-4">
              Perfil do Investidor
            </h1>
            <p className="text-lg text-gray-700">
              Descubra seu perfil de risco e monte uma carteira de investimentos adequada para você.
            </p>
          </div>

          {!showResult ? (
            <>
              {/* Quiz */}
              <div className="mb-8">
                <div className="bg-blue-50 p-6 rounded-lg mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-blue-600 font-semibold">
                      Pergunta {currentQuestion + 1} de {questions.length}
                    </span>
                    <div className="bg-blue-200 rounded-full h-2 w-32">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <h2 className="text-xl font-semibold text-blue-900 mb-6">
                    {questions[currentQuestion].question}
                  </h2>
                  <div className="space-y-3">
                    {questions[currentQuestion].options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswer(option.score)}
                        className="w-full text-left p-4 bg-white border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
                      >
                        {option.text}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Results */}
              <div className="mb-8">
                <div className={`bg-${profileData[getProfile()].color}-50 p-6 rounded-lg mb-6 border border-${profileData[getProfile()].color}-200`}>
                  <div className="text-center mb-6">
                    <Target className={`h-12 w-12 text-${profileData[getProfile()].color}-600 mx-auto mb-4`} />
                    <h2 className={`text-3xl font-bold text-${profileData[getProfile()].color}-800 mb-2`}>
                      {profileData[getProfile()].title}
                    </h2>
                    <p className="text-gray-700 text-lg">
                      {profileData[getProfile()].description}
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      Sua pontuação: {getTotalScore()} de 18 pontos
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                        Suas Características
                      </h3>
                      <ul className="space-y-2">
                        {profileData[getProfile()].characteristics.map((char, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-green-600 mr-2">•</span>
                            <span className="text-gray-700">{char}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <TrendingUp className="h-5 w-5 text-blue-600 mr-2" />
                        Investimentos Recomendados
                      </h3>
                      <ul className="space-y-2">
                        {profileData[getProfile()].investments.map((investment, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            <span className="text-gray-700">{investment}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center">
                      <Target className="h-5 w-5 text-purple-600 mr-2" />
                      Alocação Sugerida
                    </h3>
                    <p className="text-gray-700">{profileData[getProfile()].allocation}</p>
                  </div>
                </div>

                <div className="text-center">
                  <button
                    onClick={resetQuiz}
                    className="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
                  >
                    Refazer Teste
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Profile Information */}
          {!showResult && (
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-blue-900 mb-6">
                Entenda os Perfis de Investidor
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                  <Shield className="h-8 w-8 text-green-600 mb-4" />
                  <h3 className="text-xl font-semibold text-green-800 mb-3">Conservador</h3>
                  <p className="text-gray-700 mb-4">
                    Prioriza a segurança e preservação do capital. Prefere investimentos de baixo risco.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Risco: Baixo</li>
                    <li>• Retorno: Moderado</li>
                    <li>• Prazo: Curto a médio</li>
                  </ul>
                </div>

                <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
                  <Target className="h-8 w-8 text-yellow-600 mb-4" />
                  <h3 className="text-xl font-semibold text-yellow-800 mb-3">Moderado</h3>
                  <p className="text-gray-700 mb-4">
                    Busca equilibrio entre segurança e rentabilidade. Aceita oscilações moderadas.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Risco: Médio</li>
                    <li>• Retorno: Bom</li>
                    <li>• Prazo: Médio a longo</li>
                  </ul>
                </div>

                <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                  <TrendingUp className="h-8 w-8 text-red-600 mb-4" />
                  <h3 className="text-xl font-semibold text-red-800 mb-3">Arrojado</h3>
                  <p className="text-gray-700 mb-4">
                    Aceita riscos maiores em busca de rentabilidade superior. Foco no longo prazo.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Risco: Alto</li>
                    <li>• Retorno: Alto potencial</li>
                    <li>• Prazo: Longo</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Important Notes */}
          <div className="bg-blue-50 p-6 rounded-lg mb-8">
            <h3 className="text-xl font-semibold text-blue-800 mb-4 flex items-center">
              <AlertCircle className="h-5 w-5 mr-2" />
              Pontos Importantes
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span><strong>Seu perfil pode mudar:</strong> Com o tempo, conhecimento e mudanças na vida, seu perfil de risco pode evoluir.</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span><strong>Diversificação é fundamental:</strong> Mesmo dentro do seu perfil, diversifique seus investimentos.</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span><strong>Reserva de emergência primeiro:</strong> Antes de investir conforme seu perfil, tenha uma reserva de emergência.</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span><strong>Estude sempre:</strong> Independente do perfil, continue aprendendo sobre investimentos.</span>
              </li>
            </ul>
          </div>

          {/* Next Steps */}
          {showResult && (
            <div className="bg-gradient-to-r from-green-100 to-blue-100 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-4">🎯 Próximos Passos</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <input type="checkbox" className="mr-3" />
                  <span className="text-gray-700">Abrir conta em uma corretora confiável</span>
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="mr-3" />
                  <span className="text-gray-700">Criar sua reserva de emergência</span>
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="mr-3" />
                  <span className="text-gray-700">Estudar os investimentos recomendados para seu perfil</span>
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="mr-3" />
                  <span className="text-gray-700">Começar com pequenos valores</span>
                </div>
                <div className="flex items-center">
                  <input type="checkbox" className="mr-3" />
                  <span className="text-gray-700">Revisar e ajustar sua carteira periodicamente</span>
                </div>
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="mt-8 text-center">
            <Link 
              to="/ferramentas" 
              className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors mr-4"
            >
              Usar Simuladores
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

export default PerfilInvestidor;

