import React, { useState } from 'react';
import { ArrowLeft, Search, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const Glossario = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const glossaryTerms = [
    {
      letter: 'A',
      terms: [
        {
          term: 'Ação',
          definition: 'Título que representa uma fração do capital social de uma empresa. Quem possui ações é sócio da empresa.'
        },
        {
          term: 'Aporte',
          definition: 'Valor investido ou adicionado a um investimento já existente.'
        },
        {
          term: 'Ativo',
          definition: 'Qualquer bem, direito ou valor que pode gerar renda ou se valorizar ao longo do tempo.'
        }
      ]
    },
    {
      letter: 'B',
      terms: [
        {
          term: 'B3',
          definition: 'Bolsa de valores brasileira onde são negociadas ações, títulos e outros valores mobiliários.'
        },
        {
          term: 'Benchmark',
          definition: 'Índice de referência usado para comparar o desempenho de um investimento.'
        },
        {
          term: 'Bovespa',
          definition: 'Antigo nome da bolsa de valores de São Paulo, hoje incorporada à B3.'
        }
      ]
    },
    {
      letter: 'C',
      terms: [
        {
          term: 'CDB',
          definition: 'Certificado de Depósito Bancário. Título de renda fixa emitido por bancos.'
        },
        {
          term: 'CDI',
          definition: 'Certificado de Depósito Interbancário. Taxa de referência para investimentos de renda fixa.'
        },
        {
          term: 'Corretora',
          definition: 'Instituição autorizada a intermediar operações no mercado financeiro.'
        },
        {
          term: 'Custódia',
          definition: 'Serviço de guarda e administração de títulos e valores mobiliários.'
        }
      ]
    },
    {
      letter: 'D',
      terms: [
        {
          term: 'Diversificação',
          definition: 'Estratégia de distribuir investimentos em diferentes ativos para reduzir riscos.'
        },
        {
          term: 'Dividendos',
          definition: 'Parte do lucro de uma empresa distribuída aos acionistas.'
        },
        {
          term: 'Due Diligence',
          definition: 'Processo de análise detalhada de um investimento antes da aplicação.'
        }
      ]
    },
    {
      letter: 'E',
      terms: [
        {
          term: 'ETF',
          definition: 'Exchange Traded Fund. Fundo de investimento negociado na bolsa como uma ação.'
        },
        {
          term: 'Equity',
          definition: 'Termo em inglês para ações ou participação societária.'
        }
      ]
    },
    {
      letter: 'F',
      terms: [
        {
          term: 'FGC',
          definition: 'Fundo Garantidor de Créditos. Protege investimentos em renda fixa até R$ 250.000.'
        },
        {
          term: 'FII',
          definition: 'Fundo de Investimento Imobiliário. Investe em imóveis e títulos do setor imobiliário.'
        },
        {
          term: 'Fidc',
          definition: 'Fundo de Investimento em Direitos Creditórios. Investe em recebíveis.'
        }
      ]
    },
    {
      letter: 'I',
      terms: [
        {
          term: 'Ibovespa',
          definition: 'Principal índice da bolsa brasileira, composto pelas ações mais negociadas.'
        },
        {
          term: 'IPCA',
          definition: 'Índice Nacional de Preços ao Consumidor Amplo. Principal medida da inflação no Brasil.'
        },
        {
          term: 'IPO',
          definition: 'Initial Public Offering. Primeira oferta pública de ações de uma empresa.'
        }
      ]
    },
    {
      letter: 'J',
      terms: [
        {
          term: 'Juros Compostos',
          definition: 'Juros calculados sobre o capital inicial mais os juros acumulados. "Juros sobre juros".'
        },
        {
          term: 'Juros Simples',
          definition: 'Juros calculados apenas sobre o capital inicial, sem incorporar rendimentos anteriores.'
        }
      ]
    },
    {
      letter: 'L',
      terms: [
        {
          term: 'LCA',
          definition: 'Letra de Crédito do Agronegócio. Título de renda fixa isento de IR para pessoa física.'
        },
        {
          term: 'LCI',
          definition: 'Letra de Crédito Imobiliário. Título de renda fixa isento de IR para pessoa física.'
        },
        {
          term: 'Liquidez',
          definition: 'Facilidade de converter um investimento em dinheiro rapidamente.'
        }
      ]
    },
    {
      letter: 'M',
      terms: [
        {
          term: 'Mercado Primário',
          definition: 'Mercado onde são negociados títulos pela primeira vez, diretamente do emissor.'
        },
        {
          term: 'Mercado Secundário',
          definition: 'Mercado onde são negociados títulos já emitidos, entre investidores.'
        }
      ]
    },
    {
      letter: 'P',
      terms: [
        {
          term: 'P/L',
          definition: 'Preço sobre Lucro. Indicador que mostra quantos anos uma empresa levaria para pagar seu preço atual.'
        },
        {
          term: 'Poupança',
          definition: 'Investimento tradicional brasileiro com baixa rentabilidade e liquidez diária.'
        },
        {
          term: 'Previdência Privada',
          definition: 'Investimento de longo prazo para complementar a aposentadoria oficial.'
        }
      ]
    },
    {
      letter: 'R',
      terms: [
        {
          term: 'Renda Fixa',
          definition: 'Investimentos com rentabilidade previsível, como títulos públicos e CDBs.'
        },
        {
          term: 'Renda Variável',
          definition: 'Investimentos com rentabilidade imprevisível, como ações e fundos imobiliários.'
        },
        {
          term: 'Rentabilidade',
          definition: 'Ganho obtido em um investimento, geralmente expresso em percentual.'
        },
        {
          term: 'Risco',
          definition: 'Possibilidade de perda ou de não obter o retorno esperado em um investimento.'
        }
      ]
    },
    {
      letter: 'S',
      terms: [
        {
          term: 'Selic',
          definition: 'Taxa básica de juros da economia brasileira, definida pelo Banco Central.'
        },
        {
          term: 'Stop Loss',
          definition: 'Ordem para vender um ativo automaticamente quando atinge determinado preço de perda.'
        }
      ]
    },
    {
      letter: 'T',
      terms: [
        {
          term: 'Tesouro Direto',
          definition: 'Programa do governo federal para venda de títulos públicos a pessoas físicas.'
        },
        {
          term: 'Ticker',
          definition: 'Código de identificação de uma ação na bolsa (ex: PETR4, VALE3).'
        },
        {
          term: 'Tributação',
          definition: 'Cobrança de impostos sobre os ganhos de investimentos.'
        }
      ]
    },
    {
      letter: 'V',
      terms: [
        {
          term: 'Volatilidade',
          definition: 'Medida da variação de preço de um ativo. Alta volatilidade = maior risco.'
        },
        {
          term: 'Vencimento',
          definition: 'Data em que um título de renda fixa deve ser resgatado pelo emissor.'
        }
      ]
    },
    {
      letter: 'Y',
      terms: [
        {
          term: 'Yield',
          definition: 'Rendimento de um investimento, geralmente expresso em percentual anual.'
        }
      ]
    }
  ];

  const filteredTerms = glossaryTerms.map(section => ({
    ...section,
    terms: section.terms.filter(item =>
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(section => section.terms.length > 0);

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
            <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-blue-900 mb-4">
              Glossário de Investimentos (A-Z)
            </h1>
            <p className="text-lg text-gray-700">
              Dicionário completo com todos os termos que você precisa conhecer no mundo dos investimentos.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Buscar termo ou definição..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Alphabet Navigation */}
          {!searchTerm && (
            <div className="mb-8">
              <div className="flex flex-wrap justify-center gap-2">
                {glossaryTerms.map(section => (
                  <a
                    key={section.letter}
                    href={`#letter-${section.letter}`}
                    className="w-10 h-10 bg-blue-100 hover:bg-blue-200 text-blue-900 font-semibold rounded-lg flex items-center justify-center transition-colors"
                  >
                    {section.letter}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Terms */}
          <div className="space-y-8">
            {filteredTerms.map(section => (
              <div key={section.letter} id={`letter-${section.letter}`}>
                <h2 className="text-3xl font-bold text-blue-900 mb-6 border-b-2 border-blue-200 pb-2">
                  {section.letter}
                </h2>
                <div className="grid gap-4">
                  {section.terms.map((item, index) => (
                    <div key={index} className="bg-gray-50 p-6 rounded-lg hover:bg-gray-100 transition-colors">
                      <h3 className="text-xl font-semibold text-blue-900 mb-2">
                        {item.term}
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        {item.definition}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {searchTerm && filteredTerms.length === 0 && (
            <div className="text-center py-12">
              <Search className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Nenhum termo encontrado
              </h3>
              <p className="text-gray-500">
                Tente buscar por outro termo ou verifique a ortografia.
              </p>
            </div>
          )}

          {/* Footer Info */}
          <div className="mt-12 bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">💡 Dica do InvStart</h3>
            <p className="text-gray-700 mb-4">
              Este glossário é uma ferramenta de consulta rápida. Para entender melhor cada conceito, 
              recomendamos que você leia nossos artigos educacionais completos.
            </p>
            <p className="text-gray-700">
              <strong>Não encontrou um termo?</strong> Entre em contato conosco e adicionaremos à nossa lista!
            </p>
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <Link 
              to="/conteudo" 
              className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors mr-4"
            >
              Ver Artigos Educacionais
            </Link>
            <Link 
              to="/contato" 
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              Sugerir Termo
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Glossario;

