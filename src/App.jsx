import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Menu, X, TrendingUp, Shield, DollarSign, BookOpen, Calculator, Users, Phone, Mail } from 'lucide-react'
import './App.css'

// Import das imagens
import crescimentoFinanceiro from './assets/crescimento-financeiro.jpg'
import segurancaFinanceira from './assets/seguranca-financeira.webp'
import iconMoney from './assets/icon-money.png'
import iconSecurity from './assets/icon-security.png'
import iconGrowth from './assets/icon-growth.png'
import iconEducation from './assets/icon-education.png'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState('home')
  const [investmentAmount, setInvestmentAmount] = useState(100)
  const [investmentYears, setInvestmentYears] = useState(5)

  // Função para calcular simulação de investimento
  const calculateInvestment = () => {
    const monthlyRate = 0.01 // 1% ao mês (12% ao ano)
    const months = investmentYears * 12
    const futureValue = investmentAmount * (((1 + monthlyRate) ** months - 1) / monthlyRate)
    return futureValue.toFixed(2)
  }

  const Header = () => (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary">InvStart</h1>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`text-sm font-medium transition-colors hover:text-primary ${currentPage === 'home' ? 'text-primary' : 'text-gray-600'}`}
            >
              Início
            </button>
            <button 
              onClick={() => setCurrentPage('about')}
              className={`text-sm font-medium transition-colors hover:text-primary ${currentPage === 'about' ? 'text-primary' : 'text-gray-600'}`}
            >
              Sobre Nós
            </button>
            <button 
              onClick={() => setCurrentPage('content')}
              className={`text-sm font-medium transition-colors hover:text-primary ${currentPage === 'content' ? 'text-primary' : 'text-gray-600'}`}
            >
              Conteúdo
            </button>
            <button 
              onClick={() => setCurrentPage('tools')}
              className={`text-sm font-medium transition-colors hover:text-primary ${currentPage === 'tools' ? 'text-primary' : 'text-gray-600'}`}
            >
              Ferramentas
            </button>
            <button 
              onClick={() => setCurrentPage('plans')}
              className={`text-sm font-medium transition-colors hover:text-primary ${currentPage === 'plans' ? 'text-primary' : 'text-gray-600'}`}
            >
              Planos
            </button>
            <button 
              onClick={() => setCurrentPage('contact')}
              className={`text-sm font-medium transition-colors hover:text-primary ${currentPage === 'contact' ? 'text-primary' : 'text-gray-600'}`}
            >
              Contato
            </button>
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
              <button 
                onClick={() => { setCurrentPage('home'); setIsMenuOpen(false); }}
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-primary"
              >
                Início
              </button>
              <button 
                onClick={() => { setCurrentPage('about'); setIsMenuOpen(false); }}
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-primary"
              >
                Sobre Nós
              </button>
              <button 
                onClick={() => { setCurrentPage('content'); setIsMenuOpen(false); }}
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-primary"
              >
                Conteúdo
              </button>
              <button 
                onClick={() => { setCurrentPage('tools'); setIsMenuOpen(false); }}
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-primary"
              >
                Ferramentas
              </button>
              <button 
                onClick={() => { setCurrentPage('plans'); setIsMenuOpen(false); }}
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-primary"
              >
                Planos
              </button>
              <button 
                onClick={() => { setCurrentPage('contact'); setIsMenuOpen(false); }}
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-primary"
              >
                Contato
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )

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
            <Button 
              size="lg" 
              className="btn-secondary text-lg px-8 py-4 rounded-lg font-semibold"
              onClick={() => setCurrentPage('content')}
            >
              Quero Aprender a Investir
            </Button>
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

            <Button 
              className="w-full btn-secondary"
              onClick={() => setCurrentPage('content')}
            >
              Quero Aprender Mais
            </Button>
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
              <li><button onClick={() => setCurrentPage('about')} className="text-gray-300 hover:text-white">Sobre Nós</button></li>
              <li><button onClick={() => setCurrentPage('content')} className="text-gray-300 hover:text-white">Conteúdo</button></li>
              <li><button onClick={() => setCurrentPage('tools')} className="text-gray-300 hover:text-white">Ferramentas</button></li>
              <li><button onClick={() => setCurrentPage('plans')} className="text-gray-300 hover:text-white">Planos</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <Mail size={16} />
                <span className="text-gray-300">contato@invstart.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={16} />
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
        
        <div className="border-t border-gray-600 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 InvStart. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )

  const HomePage = () => (
    <>
      <HeroSection />
      <BenefitsSection />
      <SimulatorSection />
      <TestimonialsSection />
    </>
  )

  const AboutPage = () => (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-6">
            Quem Está Por Trás do InvStart?
          </h1>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src={segurancaFinanceira} 
              alt="Segurança Financeira" 
              className="rounded-lg shadow-lg w-full"
            />
          </div>
          
          <div>
            <blockquote className="text-xl text-gray-600 italic mb-6">
              "Nosso propósito é democratizar o acesso ao mundo dos investimentos, 
              traduzindo o economês para o dia a dia."
            </blockquote>
            
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-primary">Nossa Missão</h3>
              <p className="text-gray-600">
                Acreditamos que todos merecem ter acesso à educação financeira de qualidade. 
                Por isso, criamos o InvStart para tornar os investimentos simples, 
                seguros e acessíveis para iniciantes.
              </p>
              
              <h3 className="text-2xl font-bold text-primary">Parcerias</h3>
              <p className="text-gray-600">
                Trabalhamos em parceria com educadores financeiros renomados e 
                plataformas oficiais como B3 e Tesouro Direto para garantir 
                informações sempre atualizadas e confiáveis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const ContentPage = () => (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-6">
            Aprenda a Investir do Zero
          </h1>
          <p className="text-xl text-gray-600">
            Conteúdo educacional completo para sua jornada de investimentos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="card-hover">
            <CardHeader>
              <img src={iconEducation} alt="Educação" className="w-12 h-12 mb-4" />
              <CardTitle>O que são Renda Fixa e Variável</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Entenda as diferenças fundamentais entre os tipos de investimento 
                e qual é o melhor para seu perfil.
              </CardDescription>
              <Button className="w-full btn-primary">
                Quero Começar Agora
              </Button>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <TrendingUp className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Tesouro Direto ou CDB?</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Compare as principais opções de renda fixa e descubra 
                qual oferece melhor rentabilidade para você.
              </CardDescription>
              <Button className="w-full btn-primary">
                Quero Começar Agora
              </Button>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <DollarSign className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Começando com R$ 100</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Aprenda como dar os primeiros passos nos investimentos 
                mesmo com pouco dinheiro.
              </CardDescription>
              <Button className="w-full btn-primary">
                Quero Começar Agora
              </Button>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <BookOpen className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Glossário de Investimentos (A-Z)</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Dicionário completo com todos os termos que você precisa 
                conhecer no mundo dos investimentos.
              </CardDescription>
              <Button className="w-full btn-primary">
                Quero Começar Agora
              </Button>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <Shield className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Segurança nos Investimentos</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Como proteger seu dinheiro e evitar armadilhas comuns 
                no mundo dos investimentos.
              </CardDescription>
              <Button className="w-full btn-primary">
                Quero Começar Agora
              </Button>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <Users className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Perfil do Investidor</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Descubra seu perfil de risco e monte uma carteira 
                de investimentos adequada para você.
              </CardDescription>
              <Button className="w-full btn-primary">
                Quero Começar Agora
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )

  const ToolsPage = () => (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-6">
            Simule e Organize Seus Investimentos
          </h1>
          <p className="text-xl text-gray-600">
            Ferramentas práticas para planejar sua jornada financeira
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="card-hover">
            <CardHeader>
              <Calculator className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Simulador de Renda Fixa</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Simule investimentos em Tesouro Direto, CDB e outros 
                produtos de renda fixa.
              </CardDescription>
              <Button className="w-full btn-primary">
                Usar Simulador
              </Button>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <TrendingUp className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Calculadora de Juros Compostos</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Veja o poder dos juros compostos e como seu dinheiro 
                pode crescer ao longo do tempo.
              </CardDescription>
              <Button className="w-full btn-primary">
                Calcular Juros
              </Button>
            </CardContent>
          </Card>

          <Card className="card-hover">
            <CardHeader>
              <BookOpen className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Checklist PDF</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                "O que preciso antes de investir?" - Guia completo 
                para se preparar para os investimentos.
              </CardDescription>
              <Button className="w-full btn-secondary">
                Download Grátis
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )

  const PlansPage = () => (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-6">
            Comece com Nossos Guias e Mentorias
          </h1>
          <p className="text-xl text-gray-600">
            Escolha o plano ideal para sua jornada de investimentos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="card-hover border-2 border-secondary">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-primary">Guia Gratuito</CardTitle>
              <div className="text-4xl font-bold text-secondary">Grátis</div>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">Guia PDF: "Primeiros Passos no Mundo dos Investimentos"</h4>
              <ul className="space-y-2 text-gray-600">
                <li>✓ Conceitos básicos de investimentos</li>
                <li>✓ Como sair da poupança</li>
                <li>✓ Primeiros passos práticos</li>
                <li>✓ Checklist completo</li>
              </ul>
              <Button className="w-full btn-secondary">
                Download Grátis
              </Button>
            </CardContent>
          </Card>

          <Card className="card-hover border-2 border-primary">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-primary">Curso Express</CardTitle>
              <div className="text-4xl font-bold text-primary">R$ 197</div>
              <div className="text-sm text-gray-600">ou 12x de R$ 19,70</div>
            </CardHeader>
            <CardContent className="space-y-4">
              <h4 className="font-semibold">Vídeos + Mentoria Individual</h4>
              <ul className="space-y-2 text-gray-600">
                <li>✓ 20+ vídeo aulas práticas</li>
                <li>✓ Mentoria individual de 1h</li>
                <li>✓ Grupo exclusivo no WhatsApp</li>
                <li>✓ Planilhas e ferramentas</li>
                <li>✓ Certificado de conclusão</li>
                <li>✓ Acesso vitalício</li>
              </ul>
              <Button className="w-full btn-primary">
                Comprar Agora
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )

  const ContactPage = () => (
    <div className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-6">
            Fale com a Gente
          </h1>
          <p className="text-xl text-gray-600">
            Tem dúvidas? Estamos aqui para ajudar!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Card>
            <CardHeader>
              <CardTitle>Envie sua Mensagem</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Seu nome completo"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="seu@email.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pergunta
                </label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Como podemos ajudar você?"
                ></textarea>
              </div>
              
              <Button className="w-full btn-primary">
                Enviar Mensagem
              </Button>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Contato Direto</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="text-primary" size={20} />
                  <span>contato@invstart.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="text-primary" size={20} />
                  <span>(11) 99999-9999</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Redes Sociais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col space-y-2">
                  <a href="#" className="text-primary hover:underline">📱 Instagram: @invstart</a>
                  <a href="#" className="text-primary hover:underline">🎥 YouTube: InvStart Educação</a>
                  <a href="#" className="text-primary hover:underline">🎵 TikTok: @invstart</a>
                </div>
              </CardContent>
            </Card>

            <div className="bg-secondary p-6 rounded-lg">
              <h3 className="font-bold text-primary mb-2">WhatsApp Flutuante</h3>
              <p className="text-gray-600 mb-4">
                Precisa de ajuda rápida? Fale conosco pelo WhatsApp!
              </p>
              <Button className="btn-primary">
                Abrir WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />
      case 'about':
        return <AboutPage />
      case 'content':
        return <ContentPage />
      case 'tools':
        return <ToolsPage />
      case 'plans':
        return <PlansPage />
      case 'contact':
        return <ContactPage />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {renderCurrentPage()}
      </main>
      <Footer />
    </div>
  )
}

export default App

