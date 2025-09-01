import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Menu, X, TrendingUp, Shield, DollarSign, BookOpen, Calculator, Users, Phone, Mail } from 'lucide-react'
import './App.css'

// Import das páginas
import RendaFixaVariavel from './pages/RendaFixaVariavel.jsx'
import TesouroCDB from './pages/TesouroCDB.jsx'
import ComecandoCem from './pages/ComecandoCem.jsx'
import Glossario from './pages/Glossario.jsx'
import SegurancaInvestimentos from './pages/SegurancaInvestimentos.jsx'
import PerfilInvestidor from './pages/PerfilInvestidor.jsx'

// Import dos componentes de simuladores
import SimuladorRendaFixa from './components/SimuladorRendaFixa.jsx'
import CalculadoraJuros from './components/CalculadoraJuros.jsx'

// Import das imagens
import crescimentoFinanceiro from './assets/crescimento-financeiro.jpg'
import segurancaFinanceira from './assets/seguranca-financeira.webp'
import iconMoney from './assets/icon-money.png'
import iconSecurity from './assets/icon-security.png'
import iconGrowth from './assets/icon-growth.png'
import iconEducation from './assets/icon-education.png'

// Componente Header
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary">InvStart</Link>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-sm font-medium transition-colors hover:text-primary text-gray-600">
              Início
            </Link>
            <Link to="/sobre" className="text-sm font-medium transition-colors hover:text-primary text-gray-600">
              Sobre Nós
            </Link>
            <Link to="/conteudo" className="text-sm font-medium transition-colors hover:text-primary text-gray-600">
              Conteúdo
            </Link>
            <Link to="/ferramentas" className="text-sm font-medium transition-colors hover:text-primary text-gray-600">
              Ferramentas
            </Link>
            <Link to="/planos" className="text-sm font-medium transition-colors hover:text-primary text-gray-600">
              Planos
            </Link>
            <Link to="/contato" className="text-sm font-medium transition-colors hover:text-primary text-gray-600">
              Contato
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-primary"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link to="/" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-primary">
                Início
              </Link>
              <Link to="/sobre" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-primary">
                Sobre Nós
              </Link>
              <Link to="/conteudo" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-primary">
                Conteúdo
              </Link>
              <Link to="/ferramentas" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-primary">
                Ferramentas
              </Link>
              <Link to="/planos" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-primary">
                Planos
              </Link>
              <Link to="/contato" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-primary">
                Contato
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

// Componente Home Page
const HomePage = () => {
  const [investmentAmount, setInvestmentAmount] = useState(100)
  const [investmentYears, setInvestmentYears] = useState(5)

  // Função para calcular simulação de investimento
  const calculateInvestment = () => {
    const monthlyRate = 0.01 // 1% ao mês (12% ao ano)
    const months = investmentYears * 12
    const futureValue = investmentAmount * (((1 + monthlyRate) ** months - 1) / monthlyRate)
    return futureValue.toFixed(2)
  }

  const HeroSection = () => (
    <section className="hero-gradient text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              💸 Comece a Investir com Segurança e Simplicidade
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Descubra como sair da poupança e fazer seu dinheiro trabalhar por você.
            </p>
            <Link to="/conteudo">
              <Button size="lg" className="btn-secondary text-lg px-8 py-4 rounded-lg font-semibold">
                Quero Aprender a Investir
              </Button>
            </Link>
          </div>
          <div className="flex justify-center">
            <img 
              src={crescimentoFinanceiro} 
              alt="Crescimento Financeiro" 
              className="rounded-lg shadow-2xl max-w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )

  const BenefitsSection = () => (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Benefícios de Investir Desde Já
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transforme sua relação com o dinheiro e construa um futuro financeiro sólido
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="card-hover text-center">
            <CardHeader>
              <div className="mx-auto mb-4">
                <img src={iconMoney} alt="Ganhe mais" className="w-16 h-16 mx-auto" />
              </div>
              <CardTitle className="text-xl font-bold text-primary">
                Ganhe mais do que a poupança
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600">
                Seus investimentos podem render muito mais que os 0,5% ao mês da poupança. 
                Descubra opções seguras com rentabilidade superior.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="card-hover text-center">
            <CardHeader>
              <div className="mx-auto mb-4">
                <img src={iconSecurity} alt="Reserva de emergência" className="w-16 h-16 mx-auto" />
              </div>
              <CardTitle className="text-xl font-bold text-primary">
                Crie reserva de emergência
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600">
                Aprenda a construir uma reserva sólida para imprevistos, 
                garantindo tranquilidade e segurança financeira.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="card-hover text-center">
            <CardHeader>
              <div className="mx-auto mb-4">
                <img src={iconGrowth} alt="Independência financeira" className="w-16 h-16 mx-auto" />
              </div>
              <CardTitle className="text-xl font-bold text-primary">
                Conquiste independência financeira
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600">
                Com planejamento e disciplina, construa um patrimônio que 
                trabalhe por você e garanta sua liberdade financeira.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )

  const SimulatorSection = () => (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Mini Simulador de Investimentos
          </h2>
          <p className="text-xl text-gray-600">
            Veja quanto seu dinheiro pode render ao longo do tempo
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-center text-2xl">
              Simule seu Investimento
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Valor mensal (R$)
              </label>
              <input
                type="number"
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                min="1"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Período (anos)
              </label>
              <input
                type="number"
                value={investmentYears}
                onChange={(e) => setInvestmentYears(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                min="1"
                max="30"
              />
            </div>

            <div className="bg-primary text-white p-6 rounded-lg text-center">
              <p className="text-lg mb-2">Valor estimado em {investmentYears} anos:</p>
              <p className="text-3xl font-bold">R$ {calculateInvestment()}</p>
              <p className="text-sm mt-2 opacity-90">
                *Simulação baseada em 1% ao mês (12% ao ano)
              </p>
            </div>

            <Link to="/conteudo">
              <Button className="w-full btn-secondary">
                Quero Aprender Mais
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </section>
  )

  const TestimonialsSection = () => (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Depoimentos de Alunos Iniciantes
          </h2>
          <p className="text-xl text-gray-600">
            Veja como outras pessoas transformaram sua vida financeira
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="card-hover">
            <CardHeader>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  M
                </div>
                <div>
                  <CardTitle className="text-lg">Maria Silva</CardTitle>
                  <CardDescription>Professora, 28 anos</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                "Nunca pensei que investir fosse tão simples! Em 6 meses já consegui 
                sair da poupança e meus investimentos estão rendendo muito mais."
              </p>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  J
                </div>
                <div>
                  <CardTitle className="text-lg">João Santos</CardTitle>
                  <CardDescription>Engenheiro, 35 anos</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                "O conteúdo é muito didático. Consegui entender conceitos que antes 
                pareciam impossíveis. Hoje tenho uma carteira diversificada."
              </p>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  A
                </div>
                <div>
                  <CardTitle className="text-lg">Ana Costa</CardTitle>
                  <CardDescription>Designer, 24 anos</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                "Comecei com apenas R$ 50 por mês. Hoje, dois anos depois, 
                já tenho uma reserva de emergência e invisto em renda variável."
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )

  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <SimulatorSection />
      <TestimonialsSection />
    </>
  )
}

// Página de Conteúdo
const ConteudoPage = () => (
  <div className="min-h-screen bg-gray-50 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Aprenda a Investir do Zero
        </h1>
        <p className="text-lg text-gray-700">
          Conteúdo educacional completo para você começar a investir com segurança
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card className="card-hover">
          <CardHeader>
            <div className="flex items-center mb-4">
              <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
              <CardTitle className="text-xl">O que são Renda Fixa e Variável</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-gray-600 mb-4">
              Entenda as diferenças fundamentais entre os tipos de investimento e qual é o melhor para seu perfil.
            </CardDescription>
            <Link to="/renda-fixa-variavel">
              <Button className="w-full bg-blue-900 hover:bg-blue-800">
                Quero Começar Agora
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardHeader>
            <div className="flex items-center mb-4">
              <TrendingUp className="h-8 w-8 text-blue-600 mr-3" />
              <CardTitle className="text-xl">Tesouro Direto ou CDB?</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-gray-600 mb-4">
              Compare as principais opções de renda fixa e descubra qual oferece melhor rentabilidade para você.
            </CardDescription>
            <Link to="/tesouro-cdb">
              <Button className="w-full bg-blue-900 hover:bg-blue-800">
                Quero Começar Agora
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardHeader>
            <div className="flex items-center mb-4">
              <DollarSign className="h-8 w-8 text-blue-600 mr-3" />
              <CardTitle className="text-xl">Começando com R$ 100</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-gray-600 mb-4">
              Aprenda como dar os primeiros passos nos investimentos mesmo com pouco dinheiro.
            </CardDescription>
            <Link to="/comecando-cem">
              <Button className="w-full bg-blue-900 hover:bg-blue-800">
                Quero Começar Agora
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardHeader>
            <div className="flex items-center mb-4">
              <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
              <CardTitle className="text-xl">Glossário de Investimentos (A-Z)</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-gray-600 mb-4">
              Dicionário completo com todos os termos que você precisa conhecer no mundo dos investimentos.
            </CardDescription>
            <Link to="/glossario">
              <Button className="w-full bg-blue-900 hover:bg-blue-800">
                Quero Começar Agora
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardHeader>
            <div className="flex items-center mb-4">
              <Shield className="h-8 w-8 text-blue-600 mr-3" />
              <CardTitle className="text-xl">Segurança nos Investimentos</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-gray-600 mb-4">
              Como proteger seu dinheiro e evitar armadilhas comuns no mundo dos investimentos.
            </CardDescription>
            <Link to="/seguranca-investimentos">
              <Button className="w-full bg-blue-900 hover:bg-blue-800">
                Quero Começar Agora
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardHeader>
            <div className="flex items-center mb-4">
              <Users className="h-8 w-8 text-blue-600 mr-3" />
              <CardTitle className="text-xl">Perfil do Investidor</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-gray-600 mb-4">
              Descubra seu perfil de risco e monte uma carteira de investimentos adequada para você.
            </CardDescription>
            <Link to="/perfil-investidor">
              <Button className="w-full bg-blue-900 hover:bg-blue-800">
                Quero Começar Agora
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
)

// Página de Ferramentas
const FerramentasPage = () => (
  <div className="min-h-screen bg-gray-50 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <Calculator className="h-12 w-12 text-blue-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Simule e Organize Seus Investimentos
        </h1>
        <p className="text-lg text-gray-700">
          Ferramentas práticas para planejar sua jornada financeira
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="card-hover">
          <CardHeader>
            <div className="flex items-center mb-4">
              <Calculator className="h-8 w-8 text-blue-600 mr-3" />
              <CardTitle className="text-xl">Simulador de Renda Fixa</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-gray-600 mb-4">
              Simule investimentos em Tesouro Direto, CDB e outros produtos de renda fixa.
            </CardDescription>
            <Link to="/simulador-renda-fixa">
              <Button className="w-full bg-blue-900 hover:bg-blue-800">
                Usar Simulador
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardHeader>
            <div className="flex items-center mb-4">
              <TrendingUp className="h-8 w-8 text-blue-600 mr-3" />
              <CardTitle className="text-xl">Calculadora de Juros Compostos</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-gray-600 mb-4">
              Veja o poder dos juros compostos e como seu dinheiro pode crescer ao longo do tempo.
            </CardDescription>
            <Link to="/calculadora-juros">
              <Button className="w-full bg-blue-900 hover:bg-blue-800">
                Calcular Juros
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="card-hover">
          <CardHeader>
            <div className="flex items-center mb-4">
              <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
              <CardTitle className="text-xl">Checklist PDF</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-gray-600 mb-4">
              "O que preciso antes de investir?" - Guia completo para se preparar para os investimentos.
            </CardDescription>
            <Button 
              className="w-full bg-green-600 hover:bg-green-700"
              onClick={() => {
                const link = document.createElement('a');
                link.href = '/checklist-investimentos.pdf';
                link.download = 'InvStart-Checklist-Investimentos.pdf';
                link.click();
              }}
            >
              Download Grátis
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
)

// Footer Component
const Footer = () => (
  <footer className="bg-primary text-white py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-bold mb-4">InvStart</h3>
          <p className="text-gray-300">
            Seu primeiro passo nos investimentos. Educação financeira simples e acessível.
          </p>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
          <ul className="space-y-2">
            <li><Link to="/sobre" className="text-gray-300 hover:text-white">Sobre Nós</Link></li>
            <li><Link to="/conteudo" className="text-gray-300 hover:text-white">Conteúdo</Link></li>
            <li><Link to="/ferramentas" className="text-gray-300 hover:text-white">Ferramentas</Link></li>
            <li><Link to="/planos" className="text-gray-300 hover:text-white">Planos</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-4">Contato</h4>
          <ul className="space-y-2">
            <li className="flex items-center">
              <Mail className="h-4 w-4 mr-2" />
              <span className="text-gray-300">contato@invstart.com</span>
            </li>
            <li className="flex items-center">
              <Phone className="h-4 w-4 mr-2" />
              <span className="text-gray-300">(11) 99999-9999</span>
            </li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-4">Redes Sociais</h4>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-300 hover:text-white">Instagram</a>
            <a href="#" className="text-gray-300 hover:text-white">YouTube</a>
            <a href="#" className="text-gray-300 hover:text-white">TikTok</a>
          </div>
        </div>
      </div>
      
      <div className="border-t border-gray-700 mt-8 pt-8 text-center">
        <p className="text-gray-300">
          © 2024 InvStart. Todos os direitos reservados.
        </p>
      </div>
    </div>
  </footer>
)

// Componente principal App
function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/conteudo" element={<ConteudoPage />} />
            <Route path="/ferramentas" element={<FerramentasPage />} />
            <Route path="/renda-fixa-variavel" element={<RendaFixaVariavel />} />
            <Route path="/tesouro-cdb" element={<TesouroCDB />} />
            <Route path="/comecando-cem" element={<ComecandoCem />} />
            <Route path="/glossario" element={<Glossario />} />
            <Route path="/seguranca-investimentos" element={<SegurancaInvestimentos />} />
            <Route path="/perfil-investidor" element={<PerfilInvestidor />} />
            <Route path="/simulador-renda-fixa" element={<SimuladorRendaFixa />} />
            <Route path="/calculadora-juros" element={<CalculadoraJuros />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

