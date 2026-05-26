import { useState, useEffect } from 'react'
import logo from './assets/logo-horizontal-xp-preto.png'
import logoBranca from './assets/logo-horizontal-xp-branca.png'
import logoInside from './assets/inside_branca.png'
import fotoLuiz from './assets/luiz.jpg'
import ReactPixel from 'react-facebook-pixel';
/* ─── CONFIG ───────────────────────────────────────── */
const WA = import.meta.env.VITE_WA;
const MAIL = import.meta.env.VITE_MAIL;
const wa = (msg = '') => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`

/* ─── SCROLL REVEAL ────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal,.reveal-l,.reveal-r')
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), parseInt(e.target.dataset.delay || 0))
        }
      })
    }, { threshold: 0.1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* ─── ICONS ────────────────────────────────────────── */
const ArrowR = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
const ArrowUR = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" /></svg>
const MenuI = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="3" y1="7" x2="21" y2="7" /><line x1="3" y1="17" x2="21" y2="17" /></svg>
const CloseI = () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
const ChevD = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="6 9 12 15 18 9" /></svg>
const IconWA = ({ s = 15 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>
const IconMail = ({ s = 14 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
const IconChk = () => <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><polyline points="20 6 9 17 4 12" /></svg>
const IconChkC = () => <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#FAC402" strokeWidth="1.2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
const IconUser = () => <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(228,228,228,.25)" strokeWidth="1"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>

/* ─── LOGO ─────────────────────────────────────────── */
function Logo({ dark = true, className = '' }) {
  return (
    <img
      src={dark ? logoBranca : logo}
      alt="Valore Elbrus XP"
      className={className}
    />
  )
}

/* ─── NAVBAR ───────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  const links = [
    { href: '#sobre', label: 'Sobre' },
    { href: '#para-quem', label: 'Para quem' },
    { href: '#metodo', label: 'Método' },
    { href: '#contato', label: 'Contato' },
  ]
  return (
    <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'nav-scrolled' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-5 flex items-center justify-between">
        <Logo light className="h-7 w-auto" />
        <div className="hidden md:flex items-center gap-9">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className="font-sans font-light text-[.76rem] tracking-widest uppercase transition-colors"
              style={{ color: 'rgba(228,228,228,.55)' }}
              onMouseEnter={e => e.target.style.color = '#FAC402'}
              onMouseLeave={e => e.target.style.color = 'rgba(228,228,228,.55)'}>
              {l.label}
            </a>
          ))}
          <a href={wa('Olá Luiz, tenho patrimônio acima de R$300 mil e gostaria de agendar um diagnóstico.')}
            target="_blank" rel="noopener noreferrer" className="btn-yellow" style={{ padding: '10px 22px', fontSize: '.75rem' }}>
            Agendar diagnóstico
          </a>
        </div>
        <button onClick={() => setOpen(v => !v)} className="md:hidden p-1" style={{ color: '#E4E4E4' }}>
          {open ? <CloseI /> : <MenuI />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t px-6 py-7 flex flex-col gap-5" style={{ background: 'rgba(33,33,33,.97)', borderColor: 'rgba(255,255,255,.08)' }}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="font-sans font-light text-[.82rem] tracking-widest uppercase pb-4 border-b transition-colors"
              style={{ color: 'rgba(228,228,228,.6)', borderColor: 'rgba(255,255,255,.07)' }}>
              {l.label}
            </a>
          ))}
          <a href={wa('Olá Luiz!')} target="_blank" rel="noopener noreferrer"
            onClick={() => setOpen(false)} className="btn-yellow mt-1" style={{ justifyContent: 'center' }}>
            Agendar diagnóstico
          </a>
        </div>
      )}
    </nav>
  )
}

/* ─── HERO — fundo azul profundo ───────────────────── */
function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ background: 'linear-gradient(145deg, #05031A 0%, #09062e 100%)' }}>

      {/* Grid texture */}

      {/* Glow blobs */}
      <div className="absolute top-0 right-0 pointer-events-none" style={{ width: '500px', height: '500px', background: 'radial-gradient(circle,rgba(250,196,2,.1) 0%,transparent 65%)', transform: 'translate(20%,-20%)' }} />
      <div className="absolute bottom-0 left-0 pointer-events-none" style={{ width: '400px', height: '400px', background: 'radial-gradient(circle,rgba(255,255,255,.06) 0%,transparent 60%)', transform: 'translate(-20%,20%)' }} />
      {/* Top rule */}
      <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(250,196,2,.5),transparent)' }} />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-10 pt-10 pb-10 w-full">
        <div className="flex flex-col lg:flex-row items-start justify-center lg:items-center gap-14 lg:gap-20">

          {/* Text */}
          <div className="flex-1 max-w-3xl">
            <div className="opacity-0 anim-in flex items-center justify-center gap-3 mb-7">
              <div className="w-6 h-px" style={{ background: '#FAC402' }} />
              <span className="font-sans font-light text-[.67rem] tracking-[.28em] uppercase" style={{ color: 'rgba(250,196,2,.8)' }}>
                Assessor de Investimentos · XP · Valore Elbrus
              </span>
            </div>

            <div className="items-center justify-center opacity-0 anim-up d1 mb-5">
              <h1 className="font-serif font-normal text-center text-white leading-[1.1]" style={{ fontSize: 'clamp(2.4rem,6.5vw,4.2rem)' }}>
                Assessoria para quem<br />
                já construiu patrimônio<br />
                <span className="shimmer-text">— e quer proteger</span><br />
                <span className="shimmer-text">e crescer com estratégia.</span>
              </h1>
            </div>


            <div className="opacity-0 pt-10 anim-up d4 flex flex-col justify-center sm:flex-row gap-3">
              <a href={wa('Olá Luiz, tenho patrimônio acima de R$300 mil e gostaria de agendar um diagnóstico.')}
                target="_blank" rel="noopener noreferrer" className="btn-yellow">
                Agendar diagnóstico gratuito <ArrowR />
              </a>
              <a href="#sobre" className="btn-white">
                Conhecer a abordagem
              </a>
            </div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none anim-float" style={{ opacity: .3, color: '#E4E4E4' }}>
        <ChevD />
      </div>
    </section>
  )
}

/* ─── CREDENTIALS STRIP — carbon bg ───────────────── */
function Strip() {
  return (
    <div style={{ background: '#212121', borderTop: '1px solid rgba(255,255,255,.06)', borderBottom: '1px solid rgba(255,255,255,.06)', padding: '14px 0' }}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-px h-4" style={{ background: 'rgba(250,196,2,.4)' }} />
          <span className="font-sans font-light text-[.67rem] tracking-[.2em] uppercase" style={{ color: 'rgba(228,228,228,.35)' }}>
            Credenciado XP Investimentos
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          {['Regulado CVM · ANBIMA', 'Proteção FGC', '+800 produtos', 'Patrimônio acima de R$ 300k'].map(t => (
            <div key={t} className="flex items-center gap-1.5">
              <span style={{ color: 'rgba(250,196,2,.6)' }}><IconChk /></span>
              <span className="font-sans font-light text-[.67rem] tracking-wide" style={{ color: 'rgba(228,228,228,.35)' }}>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── SOBRE — iron grey bg ─────────────────────────── */
function Sobre() {
  const certs = [
    { code: 'CPA-20', label: 'Certificação ANBIMA', sub: 'Produtos de investimento' },
    { code: 'ANCORD', label: 'Agente Autônomo', sub: 'Credenciamento regulatório' },
    { code: 'FBB-100', label: 'Fundação Banco do Brasil', sub: 'Certificação financeira' },
    { code: 'MBA', label: 'Finanças & Análise de Risco', sub: 'Pós-graduação' },
  ]

  return (
    <section id="sobre" style={{ background: '#474747', padding: '96px 0' }}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10">

        {/* Photo + Bio + Timeline */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-14 mb-20">

          {/* Photo */}
          <div className="lg:w-[250px] flex-shrink-0 reveal-l">
            <div className="w-full relative" style={{ aspectRatio: '3/4' }}>
              {
                <img src={fotoLuiz} alt="Luiz Antonio Schuchowsky"
                  className="w-full h-full object-cover object-top"
                  style={{ filter: 'grayscale(10%)' }} />
              }


              {/* Yellow left accent */}
              <div className="absolute top-8 -left-3 w-px h-14 hidden lg:block" style={{ background: 'rgba(250,196,2,.4)' }} />
            </div>
            <div className="mt-4 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,.08)' }}>
              <p className="font-sans font-medium text-white text-[.8rem] tracking-wide mb-0.5">Luiz Antonio Schuchowsky</p>
              <p className="font-sans font-light text-[.7rem] tracking-wide" style={{ color: 'rgba(228,228,228,.4)' }}>Assessor · Valore Elbrus XP · Curitiba</p>
            </div>
          </div>

          {/* Bio */}
          <div className="flex-1 reveal-l" data-delay="80">
            <span className="font-sans font-light text-[.65rem] tracking-[.24em] uppercase block mb-5" style={{ color: '#FAC402' }}>Sobre</span>
            <h2 className="font-serif font-normal text-white leading-[1.2] mb-5" style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)' }}>
              Não vendo produto.<br />
              <span style={{ color: 'rgba(228,228,228,.5)', fontWeight: 300 }}>Organizo decisões.</span>
            </h2>
            <div className="w-8 h-px mb-8" style={{ background: 'rgba(250,196,2,.5)' }} />
            <p className="font-serif font-normal leading-[1.9] text-[.97rem] mb-5" style={{ color: 'rgba(228,228,228,.7)' }}>
              Empresário e profissional do mercado financeiro com trajetória construída a partir do empreendedorismo real e da disciplina na formação patrimonial. Iniciei minha vida profissional no Banco do Brasil aos 14 anos e acumulei experiências em produção musical, restaurantes, eventos e locação voltada ao público de alto padrão.
            </p>
            <p className="font-serif font-normal leading-[1.9] text-[.97rem] mb-5" style={{ color: 'rgba(228,228,228,.7)' }}>
              Mantive foco permanente em investimentos e construção de patrimônio, com especialização em fundos imobiliários. Atuei como educador financeiro e hoje oriento pessoas e famílias na organização patrimonial e tomada de decisões estratégicas na Valore Elbrus.
            </p>
            <p className="font-serif leading-[1.9] text-[.97rem] mb-10" style={{ color: 'rgba(228,228,228,.5)', fontStyle: 'italic' }}>
              "O cliente que me busca não quer dica. Quer um estrategista que já viveu o que ele está construindo."
            </p>
            <a href={wa('Olá Luiz, gostaria de conhecer melhor seu trabalho.')} target="_blank" rel="noopener noreferrer"
              className="btn-yellow inline-flex">
              Conversar no WhatsApp <ArrowUR />
            </a>
          </div>

          {/* Timeline */}
          <div className="lg:w-[300px] flex-shrink-0 reveal-r" data-delay="100">
            <p className="font-sans font-light text-[.65rem] tracking-[.22em] uppercase mb-7" style={{ color: 'rgba(228,228,228,.4)' }}>Trajetória</p>
            <div className="flex flex-col">
              {[
                { p: '14 anos', l: 'Início no Banco do Brasil', d: 'Base que moldou a disciplina e o rigor com dinheiro.' },
                { p: 'Seguintes', l: 'Empreendedorismo múltiplos setores', d: 'Música, restaurantes, eventos e locação alto padrão.' },
                { p: 'Formação', l: 'Gestão Financeira + MBA', d: 'Certificações CPA-20, FBB-100 e ANCORD.' },
                { p: 'Paralelo', l: 'Educador financeiro', d: 'Cursos presenciais sobre formação patrimonial.' },
                { p: 'Hoje', l: 'Assessor · Valore Elbrus XP', d: 'Orientando famílias e empresários em Curitiba.' },
              ].map(({ p, l, d }, i) => (
                <div key={i} className="flex gap-4 pb-6 relative">
                  {i < 4 && <div className="absolute w-px top-5 bottom-0" style={{ left: '68px', background: 'rgba(250,196,2,.2)' }} />}
                  <div className="flex-shrink-0 text-right pt-0.5" style={{ width: '64px' }}>
                    <span className="font-sans font-light text-[.64rem] tracking-wide leading-tight" style={{ color: 'rgba(228,228,228,.38)' }}>{p}</span>
                  </div>
                  <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5 relative z-10" style={{ border: '1px solid #FAC402', background: '#474747' }} />
                  <div className="flex-1">
                    <p className="font-sans font-medium text-white text-[.82rem] tracking-wide mb-0.5">{l}</p>
                    <p className="font-serif text-[.8rem] leading-[1.7]" style={{ color: 'rgba(228,228,228,.5)' }}>{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="rule mb-12 reveal" />
        <div className="reveal" data-delay="80">
          <p className="font-sans font-light text-[.65rem] tracking-[.24em] uppercase mb-7" style={{ color: 'rgba(228,228,228,.38)' }}>Formação & Certificações</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px" style={{ background: 'rgba(255,255,255,.06)' }}>
            {certs.map(({ code, label, sub }) => (
              <div key={code} className="px-5 py-6 text-center" style={{ background: '#474747' }}>
                <p className="font-sans font-semibold text-[1.05rem] tracking-widest mb-1.5" style={{ color: '#FAC402' }}>{code}</p>
                <p className="font-sans font-light text-white text-[.74rem] tracking-wide mb-1">{label}</p>
                <p className="font-sans font-light text-[.66rem]" style={{ color: 'rgba(228,228,228,.4)' }}>{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── PARA QUEM — carbon bg ────────────────────────── */
function ParaQuem() {
  const perfis = [
    { tipo: 'Empresário', desc: 'Patrimônio construído através do seu negócio. Você precisa de estratégia que proteja o que foi feito, diversifique além da empresa e pense sucessão.', dores: ['Patrimônio concentrado no negócio', 'Sem planejamento tributário', 'Falta de estrutura para sucessão'] },
    { tipo: 'Profissional Liberal', desc: 'Médico, advogado, engenheiro — renda alta, tempo escasso. Alguém para organizar seu patrimônio com eficiência, sem demandar horas em decisões que não são sua especialidade.', dores: ['Alta renda, baixa organização', 'Previdência mal estruturada', 'Sem tempo para o mercado'] },
    { tipo: 'Família com Patrimônio', desc: 'Recursos acumulados ao longo de anos, dispersos ou mal alocados. Objetivo: preservar, rentabilizar com inteligência e preparar a transmissão para as próximas gerações.', dores: ['Patrimônio sem estratégia unificada', 'Exposição a riscos desnecessários', 'Preocupação com herança'] },
  ]

  return (
    <section id="para-quem" style={{ background: '#212121', padding: '96px 0', borderTop: '1px solid rgba(255,255,255,.06)' }}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10">

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 reveal">
          <div>
            <span className="font-sans font-light text-[.65rem] tracking-[.24em] uppercase block mb-4" style={{ color: '#FAC402' }}>Público ideal</span>
            <h2 className="font-serif font-normal text-white leading-[1.15]" style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)' }}>
              Para quem é<br />
              <span style={{ color: 'rgba(228,228,228,.4)', fontWeight: 300 }}>este trabalho.</span>
            </h2>
          </div>
          <div className="px-5 py-4 max-w-xs" style={{ border: '1px solid rgba(250,196,2,.25)', background: 'rgba(250,196,2,.05)' }}>
            <p className="font-sans font-light text-[.74rem] leading-relaxed" style={{ color: 'rgba(228,228,228,.6)' }}>
              Atendemos investidores com{' '}
              <strong className="font-medium" style={{ color: '#FAC402' }}>patrimônio acima de R$ 300 mil</strong>{' '}
              que buscam estratégia, não dicas.
            </p>
          </div>
        </div>

        <div className="rule-yellow mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,.06)' }}>
          {perfis.map(({ tipo, desc, dores }, i) => (
            <div key={tipo} className="card-dark p-7 reveal" data-delay={i * 100} style={{ background: '#212121' }}>
              <div className="w-4 h-px mb-5" style={{ background: '#FAC402' }} />
              <h3 className="font-sans font-medium text-white text-[.9rem] tracking-wide mb-4">{tipo}</h3>
              <p className="font-serif font-normal text-[.84rem] leading-[1.8] mb-6" style={{ color: 'rgba(228,228,228,.58)' }}>{desc}</p>
              <div className="flex flex-col gap-2.5">
                {dores.map(d => (
                  <div key={d} className="flex items-start gap-2.5">
                    <div className="w-2.5 h-px flex-shrink-0 mt-2" style={{ background: 'rgba(250,196,2,.4)' }} />
                    <span className="font-sans font-light text-[.74rem] leading-snug" style={{ color: 'rgba(228,228,228,.45)' }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── SERVIÇOS — blue bg ───────────────────────────── */
function Servicos() {
  const services = [
    { title: 'Renda Fixa', desc: 'CDBs, LCIs, LCAs, Tesouro Direto, debêntures incentivadas, CRIs e CRAs com seleção criteriosa e adequação ao perfil.' },
    { title: 'Renda Variável', desc: 'Carteiras de ações, BDRs, ETFs e FIIs estruturados para crescimento consistente de longo prazo — sem modismos.' },
    { title: 'Previdência Privada', desc: 'PGBL e VGBL com planejamento tributário eficiente, alinhados à sua aposentadoria e estratégia sucessória.' },
    { title: 'Internacional', desc: 'Diversificação global com ativos em dólar e euro. Proteção contra risco cambial e concentração geográfica.' },
    { title: 'Planejamento 360°', desc: 'Visão integrada: organização financeira, proteção, tributação e projeções de longo prazo em um único plano.' },
    { title: 'Fundos Selecionados', desc: 'Multimercado, crédito privado e fundos de gestores criteriosamente avaliados para complementar a alocação.' },
  ]

  return (
    <section id="servicos" style={{ background: '#05031A', padding: '96px 0', borderTop: '1px solid rgba(255,255,255,.1)' }}>
      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)', backgroundSize: '48px 48px' }} />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 reveal">
          <div>
            <span className="font-sans font-light text-[.65rem] tracking-[.24em] uppercase block mb-4" style={{ color: 'rgba(250,196,2,.8)' }}>Soluções</span>
            <h2 className="font-serif font-normal text-white leading-[1.15]" style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)' }}>
              Plataforma completa,<br />
              <span style={{ color: 'rgba(255,255,255,.45)', fontWeight: 300 }}>relação dedicada.</span>
            </h2>
          </div>
          <p className="font-serif font-normal text-[.9rem] leading-[1.8] max-w-xs" style={{ color: 'rgba(255,255,255,.55)' }}>
            Acesso à estrutura da XP com acompanhamento próximo e personalizado.
          </p>
        </div>

        <div className="h-px mb-12" style={{ background: 'linear-gradient(90deg,transparent,rgba(250,196,2,.4) 40%,rgba(250,196,2,.4) 60%,transparent)' }} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,.1)' }}>
          {services.map(({ title, desc }, i) => (
            <div key={title}
              className="p-7 reveal"
              data-delay={i * 60}
              style={{ background: '#05031A', border: 'none', transition: 'background .3s' }}
              onMouseEnter={e => e.currentTarget.style.background = '#090535'}
              onMouseLeave={e => e.currentTarget.style.background = '#05031A'}>
              <div className="w-4 h-px mb-5" style={{ background: 'rgba(250,196,2,.6)' }} />
              <h3 className="font-sans font-medium text-white text-[.88rem] tracking-wide mb-3">{title}</h3>
              <p className="font-serif font-normal text-[.83rem] leading-[1.8]" style={{ color: 'rgba(255,255,255,.55)' }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── MÉTODO — carbon bg ───────────────────────────── */
function Metodo() {
  const steps = [
    { n: '01', title: 'Diagnóstico', desc: 'Conversa estruturada para entender sua situação atual, objetivos, horizonte de tempo e tolerância ao risco. Sem compromisso.' },
    { n: '02', title: 'Planejamento', desc: 'Estratégia personalizada com alocação adequada, projeções realistas e visão integrada do patrimônio.' },
    { n: '03', title: 'Implementação', desc: 'Execução eficiente na plataforma XP com produtos selecionados e acompanhamento ativo desde o primeiro dia.' },
    { n: '04', title: 'Revisões', desc: 'Encontros periódicos para avaliar performance, ajustar a estratégia e manter seus objetivos no centro.' },
  ]

  return (
    <section id="metodo" style={{ background: '#212121', padding: '96px 0', borderTop: '1px solid rgba(255,255,255,.06)' }}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20">

          <div className="lg:w-5/12 reveal-l">
            <span className="font-sans font-light text-[.65rem] tracking-[.24em] uppercase block mb-5" style={{ color: '#FAC402' }}>Método</span>
            <h2 className="font-serif font-normal text-white leading-[1.2] mb-5" style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)' }}>
              Processo claro,<br />
              <span style={{ color: 'rgba(228,228,228,.38)', fontWeight: 300 }}>resultado consistente.</span>
            </h2>
            <div className="w-8 h-px mb-8" style={{ background: 'rgba(250,196,2,.4)' }} />
            <p className="font-serif font-normal leading-[1.9] text-[.95rem] mb-4" style={{ color: 'rgba(228,228,228,.5)' }}>
              O mercado migrou de venda de produtos para orientação estratégica e confiança relacional.
            </p>
            <p className="font-serif font-normal leading-[1.9] text-[.95rem] mb-10" style={{ color: 'rgba(228,228,228,.5)' }}>
              Assessoria é construir um processo disciplinado que funcione nos bons e maus momentos — com método, transparência e alinhamento total de interesses.
            </p>
            <a href={wa('Olá Luiz, gostaria de agendar um diagnóstico gratuito do meu patrimônio.')} target="_blank" rel="noopener noreferrer"
              className="btn-yellow">
              Agendar diagnóstico gratuito <ArrowR />
            </a>
          </div>

          <div className="lg:w-7/12 flex flex-col reveal-r" data-delay="100">
            {steps.map(({ n, title, desc }, i) => (
              <div key={n} className="flex gap-7 py-7 reveal" data-delay={i * 80}
                style={{ borderBottom: '1px solid rgba(255,255,255,.06)' }}>
                <span className="font-sans font-light text-[.65rem] tracking-widest pt-0.5 flex-shrink-0 w-6" style={{ color: 'rgba(250,196,2,.5)' }}>{n}</span>
                <div>
                  <h4 className="font-sans font-medium text-white text-[.86rem] tracking-wide mb-2">{title}</h4>
                  <p className="font-serif font-normal text-[.83rem] leading-[1.8]" style={{ color: 'rgba(228,228,228,.45)' }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── QUOTE — blue bg ──────────────────────────────── */
function Quote() {
  return (
    <section style={{ background: 'linear-gradient(135deg,#05031A,#05031A)', padding: '80px 0', borderTop: '1px solid rgba(255,255,255,.1)' }}>
      <div className="max-w-3xl mx-auto px-6 sm:px-10 text-center reveal">
        <div className="w-px h-10 mx-auto mb-8" style={{ background: 'rgba(250,196,2,.4)' }} />
        <p className="font-serif font-normal text-white leading-[1.75]" style={{ fontSize: 'clamp(1.1rem,3vw,1.6rem)' }}>
          "O cliente de alta renda não está comprando um produto financeiro. Está comprando credibilidade, autoridade e a segurança de que alguém competente está cuidando do que levou anos para construir."
        </p>
        <div className="w-px h-10 mx-auto mt-8 mb-9" style={{ background: 'rgba(250,196,2,.4)' }} />
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href={wa('Olá Luiz, gostaria de agendar um diagnóstico.')} target="_blank" rel="noopener noreferrer" className="btn-yellow">
            Iniciar conversa <ArrowR />
          </a>
          <a href={`mailto:${MAIL}?subject=Interesse em Diagnóstico Patrimonial`} className="btn-white">
            Enviar e-mail
          </a>
        </div>
      </div>
    </section>
  )
}

/* ─── CONTATO — carbon/iron bg ─────────────────────── */
function Contato() {
  const [form, setForm] = useState({ nome: '', email: '', tel: '', patrimonio: '', objetivo: '', msg: '' })
  const [sent, setSent] = useState(false)
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const handleConversion = (eventName) => {
    if (window.fbq) {
      window.fbq('track', eventName);
    }
    
    // Agora estamos enviando email, telefone e nome para o seu PHP
    fetch('https://luizschuchowsky.insd.me/capi.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        event_name: eventName,
        email: form.email,
        tel: form.tel,
        nome: form.nome
      }),
    }).catch(error => console.error('Erro CAPI:', error));
  };

  const patrimonios = ['R$ 300 mil – R$ 500 mil', 'R$ 500 mil – R$ 1 milhão', 'R$ 1 milhão – R$ 3 milhões', 'Acima de R$ 3 milhões']
  const objetivos = ['Proteção patrimonial', 'Crescimento da carteira', 'Planejamento sucessório', 'Revisão da estratégia', 'Internacional']

  const buildWA = () => `Olá Luiz!\n\nMe chamo *${form.nome}*.\n📧 ${form.email}\n📱 ${form.tel}\n💰 Patrimônio: ${form.patrimonio}\n🎯 Objetivo: ${form.objetivo}\n\n${form.msg || 'Gostaria de agendar um diagnóstico patrimonial.'}`
  const sendWA = () => {
    handleConversion('Lead');
    window.open(wa(buildWA()),'_blank');
    setSent(true)
  }
  const sendEmail = () => {
    handleConversion('Lead');
    const body = `Nome: ${form.nome}\nE-mail: ${form.email}\nTelefone: ${form.tel}\nPatrimônio: ${form.patrimonio}\nObjetivo: ${form.objetivo}\n\n${form.msg}`
    window.open(`mailto:${MAIL}?subject=Diagnóstico Patrimonial – ${form.nome}&body=${encodeURIComponent(body)}`)
    setSent(true)
  }

  const SelBtn = ({ val, active, onClick }) => (
    <button onClick={onClick}
      className="text-left px-3.5 py-2.5 font-sans font-light text-[.74rem] transition-all leading-snug"
      style={{
        border: `1px solid ${active ? '#FAC402' : 'rgba(255,255,255,.1)'}`,
        background: active ? 'rgba(250,196,2,.1)' : 'rgba(255,255,255,.03)',
        color: active ? '#FAC402' : 'rgba(228,228,228,.55)',
      }}>
      {val}
    </button>
  )

  return (
    <section id="contato" style={{ background: '#212121', padding: '96px 0', borderTop: '1px solid rgba(255,255,255,.06)' }}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20">

          {/* Left */}
          <div className="lg:w-5/12 reveal-l">
            <span className="font-sans font-light text-[.65rem] tracking-[.24em] uppercase block mb-5" style={{ color: '#FAC402' }}>Contato</span>
            <h2 className="font-serif font-normal text-white leading-[1.2] mb-5" style={{ fontSize: 'clamp(1.8rem,4vw,2.6rem)' }}>
              Vamos conversar sobre<br />
              <span style={{ color: 'rgba(228,228,228,.38)', fontWeight: 300 }}>o seu patrimônio.</span>
            </h2>
            <div className="w-8 h-px mb-8" style={{ background: 'rgba(250,196,2,.4)' }} />
            <p className="font-serif font-normal leading-[1.9] text-[.95rem] mb-3" style={{ color: 'rgba(228,228,228,.55)' }}>
              O primeiro passo é um diagnóstico gratuito: entendo sua situação, mapeio oportunidades e apresento possibilidades com clareza.
            </p>
            <p className="font-serif font-normal leading-[1.9] text-[.95rem] mb-12" style={{ color: 'rgba(228,228,228,.55)' }}>
              Você decide com calma. Sem pressão, sem compromisso.
            </p>

            <div className="flex flex-col gap-6 mb-12">
              {[
                { href: wa('Olá Luiz!'), label: 'WhatsApp', val: '(41) 9 9196-2927', icon: <IconWA /> },
                { href: `mailto:${MAIL}`, label: 'E-mail', val: 'Luiz.Schuchowsky@grupovaloreelbrus.com.br', icon: <IconMail /> },
              ].map(({ href, label, val, icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="flex items-start gap-4 group">
                  <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 transition-all"
                    style={{ border: '1px solid rgba(255,255,255,.1)', color: 'rgba(250,196,2,.7)' }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(250,196,2,.5)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,.1)'}>
                    {icon}
                  </div>
                  <div>
                    <p className="font-sans font-light text-[.64rem] tracking-widest uppercase mb-1" style={{ color: 'rgba(228,228,228,.35)' }}>{label}</p>
                    <p className="font-sans font-light text-[.83rem] transition-colors break-all" style={{ color: 'rgba(228,228,228,.8)' }}>{val}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="pt-8" style={{ borderTop: '1px solid rgba(255,255,255,.07)' }}>
              <Logo light className="h-6 w-auto mb-4 opacity-40" />
              <p className="font-sans font-light text-[.7rem] leading-relaxed" style={{ color: 'rgba(228,228,228,.32)' }}>
                Grupo Valore Elbrus · XP Investimentos<br />Curitiba, Paraná
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-7/12 reveal-r" data-delay="120">
            {sent ? (
              <div className="flex flex-col items-center justify-center text-center min-h-[380px] p-10"
                style={{ background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.09)' }}>
                <IconChkC />
                <h3 className="font-serif font-normal text-white text-[1.4rem] mt-5 mb-3">Mensagem recebida.</h3>
                <p className="font-serif font-normal text-[.9rem] leading-relaxed mb-6 max-w-xs" style={{ color: 'rgba(228,228,228,.55)' }}>
                  Luiz entrará em contato em breve pelo canal de sua preferência.
                </p>
                <button onClick={() => setSent(false)}
                  className="font-sans font-light text-[.7rem] tracking-widest uppercase hover:underline" style={{ color: '#FAC402' }}>
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <div className="p-8 sm:p-10" style={{ background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.09)' }}>
                <p className="font-sans font-light text-[.67rem] tracking-[.2em] uppercase mb-8" style={{ color: 'rgba(228,228,228,.35)' }}>
                  Diagnóstico inicial · gratuito · sem compromisso
                </p>

                <div className="flex flex-col gap-5">
                  <div>
                    <label className="font-sans font-light text-[.65rem] tracking-widest uppercase block mb-1.5" style={{ color: 'rgba(228,228,228,.38)' }}>Nome</label>
                    <input type="text" value={form.nome} onChange={e => set('nome', e.target.value)} placeholder="Seu nome completo" className="input-dark" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-sans font-light text-[.65rem] tracking-widest uppercase block mb-1.5" style={{ color: 'rgba(228,228,228,.38)' }}>E-mail</label>
                      <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="seu@email.com" className="input-dark" />
                    </div>
                    <div>
                      <label className="font-sans font-light text-[.65rem] tracking-widest uppercase block mb-1.5" style={{ color: 'rgba(228,228,228,.38)' }}>WhatsApp</label>
                      <input type="tel" value={form.tel} onChange={e => set('tel', e.target.value)} placeholder="(00) 9 0000-0000" className="input-dark" />
                    </div>
                  </div>

                  <div>
                    <label className="font-sans font-light text-[.65rem] tracking-widest uppercase block mb-2" style={{ color: 'rgba(228,228,228,.38)' }}>
                      Patrimônio disponível
                      <span className="ml-2 normal-case tracking-normal" style={{ color: 'rgba(250,196,2,.5)', fontSize: '.6rem' }}>— campo de qualificação</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {patrimonios.map(o => <SelBtn key={o} val={o} active={form.patrimonio === o} onClick={() => set('patrimonio', o)} />)}
                    </div>
                  </div>

                  <div>
                    <label className="font-sans font-light text-[.65rem] tracking-widest uppercase block mb-2" style={{ color: 'rgba(228,228,228,.38)' }}>Objetivo principal</label>
                    <div className="flex flex-wrap gap-2">
                      {objetivos.map(o => <SelBtn key={o} val={o} active={form.objetivo === o} onClick={() => set('objetivo', o)} />)}
                    </div>
                  </div>

                  <div>
                    <label className="font-sans font-light text-[.65rem] tracking-widest uppercase block mb-1.5" style={{ color: 'rgba(228,228,228,.38)' }}>Contexto adicional (opcional)</label>
                    <textarea value={form.msg} onChange={e => set('msg', e.target.value)} rows={3}
                      placeholder="Descreva brevemente sua situação..."
                      className="input-dark resize-none" />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button onClick={sendWA} disabled={!form.nome || !form.patrimonio}
                      className="btn-yellow flex-1 disabled:opacity-25 disabled:cursor-not-allowed">
                      <IconWA /> Via WhatsApp
                    </button>
                    <button onClick={sendEmail} disabled={!form.nome || !form.email}
                      className="btn-white flex-1 disabled:opacity-25 disabled:cursor-not-allowed">
                      <IconMail /> Via E-mail
                    </button>
                  </div>

                  <p className="font-sans font-light text-[.64rem] text-center leading-relaxed pt-1" style={{ color: 'rgba(228,228,228,.28)' }}>
                    Seus dados não serão compartilhados. Contato exclusivo do Luiz Schuchowsky.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── FOOTER ────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{ background: '#1a1a1a', borderTop: '1px solid rgba(255,255,255,.06)', padding: '40px 0' }}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-5 mb-8">
          <Logo light className="h-6 w-auto opacity-40" />
          <div className="flex gap-2.5">
            {[
              { href: wa(), icon: <IconWA s={13} /> },
              { href: `mailto:${MAIL}`, icon: <IconMail s={13} /> },
            ].map(({ href, icon }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center transition-all"
                style={{ border: '1px solid rgba(255,255,255,.1)', color: 'rgba(228,228,228,.3)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(250,196,2,.45)'; e.currentTarget.style.color = '#FAC402' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,.1)'; e.currentTarget.style.color = 'rgba(228,228,228,.3)' }}>
                {icon}
              </a>
            ))}
          </div>
        </div>
        <div className="rule-yellow mb-7 opacity-30" />

        {/* Copyright */}
        <p className="font-sans font-light text-[.65rem] leading-relaxed text-center mb-6" style={{ color: 'rgba(228,228,228,.35)' }}>
          © {new Date().getFullYear()} Valore Elbrus – Assessores de Investimentos Ltda. · Todos os direitos reservados.
        </p>

        <div className="rule mb-6 opacity-40" />

        {/* Legal disclaimer */}
        <p className="font-sans font-light text-[.6rem] leading-[1.8] text-center" style={{ color: 'rgba(228,228,228,.18)' }}>
          A Valore Elbrus – Assessores de Investimentos Ltda. é uma empresa de Assessoria de Investimento devidamente registrada na Comissão de Valores Mobiliários na forma da Resolução CVM 178/23.
          A Valore Elbrus atua no mercado financeiro credenciada à XP Investimentos CCTVM S/A, o que pode ser verificado através do site da CVM (
          <a href="https://www.cvm.gov.br" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-60 transition-opacity" style={{ color: 'rgba(228,228,228,.3)' }}>www.cvm.gov.br</a>
          ), da ANCORD (
          <a href="https://www.ancord.org.br" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-60 transition-opacity" style={{ color: 'rgba(228,228,228,.3)' }}>www.ancord.org.br</a>
          ) ou da XP Investimentos (
          <a href="https://www.xpi.com.br" target="_blank" rel="noopener noreferrer" className="underline hover:opacity-60 transition-opacity" style={{ color: 'rgba(228,228,228,.3)' }}>www.xpi.com.br</a>
          ). Na forma da legislação da CVM, o Assessor de Investimentos não pode administrar ou gerir o patrimônio de investidores.
          O Assessor de Investimentos é um intermediário e depende da autorização prévia do cliente para realizar operações no mercado financeiro.
          As informações contidas nesta página são de responsabilidade de seu autor e não representam posicionamento da Valore Elbrus – Assessores de Investimentos Ltda.
          O investimento em ações é um investimento de risco e rentabilidade passada não é garantia de rentabilidade futura.
          Na realização de operações com derivativos existe a possibilidade de perdas superiores aos valores investidos, podendo resultar em significativas perdas patrimoniais.
          Para reclamações, contate a Ouvidoria da XP Investimentos:{' '}
          <strong className="font-medium" style={{ color: 'rgba(228,228,228,.28)' }}>0800 722 3730</strong>.
        </p>
        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-gray-600 text-[10px] uppercase tracking-[0.2em] font-bold">
            Desenvolvido por{' '}
            <a
              href="https://insidestudio.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-[#B1F82A] transition-colors"
            >
              <img src={logoInside} alt="Inside Studio" className="inline-block h-6 ml-1" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}


/* ─── FAB ───────────────────────────────────────────── */
function Fab() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <a href={wa('Olá Luiz, vi seu site e tenho patrimônio acima de R$300k. Gostaria de conversar.')}
      target="_blank" rel="noopener noreferrer"
      className={`fixed bottom-6 right-5 z-50 inline-flex items-center gap-2.5 font-sans font-light text-[.72rem] tracking-widest uppercase transition-all duration-500 ${show ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0 pointer-events-none'}`}
      style={{ background: '#FAC402', color: '#212121', padding: '13px 22px', border: '1px solid #FAC402' }}>
      <IconWA /> <span className="hidden sm:inline">Agendar diagnóstico</span>
    </a>
  )
}

/* ─── APP ───────────────────────────────────────────── */
export default function App() {useEffect(() => {
    // Opções de configuração
    const options = {
      autoConfig: true, // Configura automaticamente o rastreamento
      debug: false,     // Mude para true se quiser ver os logs no console durante o desenvolvimento
    };

    // Inicializa o Pixel com o SEU ID
    ReactPixel.init('1294001762818942', null, options);

    // Dispara o evento de PageView (Visualização de Página)
    ReactPixel.pageView();
  }, []);
  useReveal()
  return (
    <>
      <Navbar />
      <Hero />
      <Strip />
      <Sobre />
      <ParaQuem />
      <Servicos />
      <Metodo />
      <Quote />
      <Contato />
      <Footer />
      <Fab />
    </>
  )
}
