import { useEffect, useRef, useState } from 'react'
import ramona from './assets/RamonaOc sem Fundo.png'
import ramonaIcon from './assets/Icone Ramona.png'
import './App.css'

const projects = [
  {
    id: 'operacao-dubs',
    number: '01',
    eyebrow: 'TRABALHO      EM EQUIPE',
    title: 'Operação Dubs',
    subtitle: 'Paródias de Bleach',
    description:
      'Foi onde comecei na dublagem de fato. Meu primeiro estouro veio ao dar voz a Nelliel Tu Odelschwanck — e sigo querendo crescer junto do canal.',
    sectionEyebrow: 'ONDE O SONHO COMEÇOU A TOMAR FORMA',
    accent: 'mint',
    videos: [
      {
        title: 'Nelliel',
        description: 'Uma participação em “Amigo Oculto das Espadas”.',
        timestamp: '17:55',
        videoUrl: 'https://youtu.be/tgjIztj_Ivo?t=1075',
      },
      {
        title: 'Giselle',
        description: 'Junto das outras Bambies, respondendo perguntas do público.',
        timestamp: '00:29',
        videoUrl: 'https://youtu.be/2P_I73JmvAE?t=29',
      },
      {
        title: 'Machiro',
        description: 'Em “Ichigo conhece os Vizards”, mostrando sua paixão por Super Sentais.',
        timestamp: '08:35',
        videoUrl: 'https://youtu.be/rD4k8gESYC0?t=515',
      },
    ],
  },
  {
    id: 'ramona-stellar',
    number: '02',
    eyebrow: 'DESCOBRINDO MEU NICHO',
    title: 'Star Rail',
    subtitle: 'Paródias de Honkai: Star Rail',
    description:
      'Foi com Star Rail que encontrei o tipo de conteúdo que gosto de produzir: paródias dos jogos que amo.',
    accent: 'lavender',
    videos: [
      {
        title: 'MATCH DOS SONHOS! COM BLACK SWAN | PARÓDIA STAR RAIL',
        description: 'Paródia de Honkai: Star Rail.',
        videoUrl: 'https://youtu.be/CG5OyUZ8VvM',
      },
      {
        title: 'EU E A SUSHANG COMEMOS O FRANGO DE UM ESPÍRITO MALIGNO | PARÓDIA STAR RAIL',
        description: 'Guinaifen, Sushang e HuoHuo explorando o lado sombrio de Xianzhou em um Vlog Paranormal',
        videoUrl: 'https://youtu.be/Kz1fNeVJdg8',
      },
    ],
  },
  {
    id: 'outras-dublagens',
    number: '03',
    eyebrow: 'O MUNDO É VASTO',
    title: 'Outras dublagens',
    subtitle: 'Participações, áudios & projetos especiais',
    description:
      'Aqui reúno dublagens, áudios e momentos que guardo com carinho — dentro e fora dos meus canais.',
    accent: 'coral',
    videos: [
      {
        title: 'Power jogou Doki Doki...',
        description: 'Ah... ela vai tá peladinha se arrumando pra sair...',
        videoUrl: 'https://youtu.be/hKSOJO7_Ymk',
      },
      {
        title: 'POWER E DENJI VÃO A LUA',
        description: 'Dublagem da paródia feita por RG33.',
        videoUrl: 'https://youtu.be/a9uc1pD2S74',
      },
      {
        title: 'BRIDGET DUBLADA!',
        description: 'Dublando Bridget! Minha main do Guilty Gear!',
        videoUrl: 'https://youtu.be/_Ihikuxkcto',
      },
    ],
  },
  {
    id: 'shorts',
    number: '04',
    eyebrow: 'VÍDEOS CURTOS',
    title: 'Shorts',
    subtitle: 'Dublagens em formato curto',
    description: 'Cenas e vozes em vídeos curtos publicados no YouTube.',
    accent: 'mint',
    videos: [
      { id: 'iIeMsLCFdbE', title: 'Jungle e Takyon estavam fazendo OQUE?' },
      { id: 'gmGMuGU5zcE', title: 'I Love Amy Ep 9' },
      { id: '0twdsmd0OpE', title: 'Magos sem Sapatos' },
      { id: 'Wmu7kLBP7Io', title: 'Dublando Asa Mitaka!' },
      { id: '21DyWB2QRuU', title: 'Briar e Talon — Família' },
      { id: '8wUJDLGtJE8', title: 'Evernight e seu mundo...' },
    ].map(({ id, title }) => ({
      title,
      videoUrl: `https://youtube.com/shorts/${id}`,
      isShort: true,
    })),
  },
]

function getYoutubeDetails(url) {
  if (!url) return null

  try {
    const parsedUrl = new URL(url)
    let id = ''

    if (parsedUrl.hostname === 'youtu.be') {
      id = parsedUrl.pathname.slice(1)
    } else if (parsedUrl.hostname.includes('youtube.com')) {
      id =
        parsedUrl.searchParams.get('v') ||
        parsedUrl.pathname.match(/\/(?:shorts|embed)\/([^/?]+)/)?.[1] ||
        ''
    }

    if (!id) return null

    const startTime = Number(parsedUrl.searchParams.get('t'))
    return {
      id,
      startTime: Number.isInteger(startTime) && startTime > 0 ? startTime : 0,
    }
  } catch {
    return null
  }
}

function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="m9 6 10 6-10 6V6Z" fill="currentColor" />
    </svg>
  )
}

function ThemeIcon({ theme }) {
  return theme === 'dark' ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

function SocialIcon({ network }) {
  if (network === 'youtube') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="5" width="19" height="14" rx="4" fill="currentColor" />
        <path d="m10 9 5 3-5 3V9Z" fill="#14191c" />
      </svg>
    )
  }

  if (network === 'x') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path d="M18.7 3H22l-7.2 8.2L23.4 21h-6.7l-5.2-6.8L5.5 21H2.2l7.7-8.8L1.8 3h6.9l4.7 6.2L18.7 3Zm-1.2 16h1.8L7.8 4.9H5.9L17.5 19Z" fill="currentColor" />
      </svg>
    )
  }

  if (network === 'instagram') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.4" cy="6.7" r="1" fill="currentColor" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M14.4 3h3.1c.2 1.3 1 2.5 2.1 3.2.7.4 1.5.7 2.4.7v3.2c-1.7.1-3.3-.4-4.6-1.3v6.1a6 6 0 1 1-5.2-5.9v3.3a2.8 2.8 0 1 0 2 2.7V3h3.2c-.5 1.2-.5 2.5-.5 3.8" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

function VideoCard({ video, index, accent, onPlay }) {
  const youtube = getYoutubeDetails(video.videoUrl)
  const thumbnail =
    video.thumbnail ||
    (youtube ? `https://img.youtube.com/vi/${youtube.id}/hqdefault.jpg` : '')
  const cover = (
    <>
      {thumbnail ? (
        <img src={thumbnail} alt="" loading="lazy" />
      ) : (
        <span className="cover-placeholder">
          <span className="cover-index">{String(index + 1).padStart(2, '0')}</span>
          <span className="cover-label">AMOSTRA DE VOZ</span>
        </span>
      )}
      <span className="play-mark">
        <PlayIcon />
      </span>
    </>
  )

  return (
    <article className={`video-card${video.isShort ? ' short-card' : ''}`}>
      <div className={`video-player${video.isShort ? ' short-player' : ''}`}>
        {youtube ? (
          <button
            className={`video-cover ${accent}`}
            type="button"
            aria-label={`Reproduzir ${video.title}`}
            onClick={() => onPlay(video)}
          >
            {cover}
          </button>
        ) : video.videoUrl ? (
          <a
            className={`video-cover ${accent}`}
            href={video.videoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Assistir ${video.title}`}
          >
            {cover}
          </a>
        ) : (
          <button
            className={`video-cover ${accent}`}
            type="button"
            aria-label={`${video.title}: link de vídeo não adicionado`}
            aria-disabled={!video.videoUrl}
            disabled
          >
            {cover}
          </button>
        )}
      </div>
      <div className="video-copy">
        <span className="video-type">{video.videoUrl ? 'ASSISTIR VÍDEO' : 'VÍDEO EM BREVE'}</span>
        <h3>{video.title}</h3>
        {video.description && <p>{video.description}</p>}
        {video.timestamp && <span className="video-timestamp">MINHA FALA · {video.timestamp}</span>}
        {video.videoUrl ? (
          <a className="video-link" href={video.videoUrl} target="_blank" rel="noreferrer">
            Ver no YouTube <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <span className="video-link pending">Link para adicionar</span>
        )}
      </div>
    </article>
  )
}

function VideoModal({ video, onClose }) {
  const dialogRef = useRef(null)
  const youtube = getYoutubeDetails(video.videoUrl)
  const embedParams = new URLSearchParams({ autoplay: '1' })

  if (youtube?.startTime) embedParams.set('start', String(youtube.startTime))

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()

    return () => {
      if (dialog?.open) dialog.close()
    }
  }, [])

  if (!youtube) return null

  return (
    <dialog
      className={`video-dialog${video.isShort ? ' short-dialog' : ''}`}
      ref={dialogRef}
      aria-labelledby="video-dialog-title"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          onClose()
        }
      }}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="video-dialog-content">
        <div className="video-dialog-heading">
          <h2 id="video-dialog-title">{video.title}</h2>
          <button
            className="video-dialog-close"
            type="button"
            aria-label="Fechar vídeo"
            autoFocus
            onClick={onClose}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className={`video-dialog-player${video.isShort ? ' short' : ''}`}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtube.id}?${embedParams.toString()}`}
            title={`Assistir ${video.title}`}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </dialog>
  )
}

function App() {
  const [theme, setTheme] = useState('light')
  const [activeVideo, setActiveVideo] = useState(null)

  return (
    <div className="app-shell" data-theme={theme}>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Ramona Stellar, início">
          <img className="wordmark-avatar" src={ramonaIcon} alt="" />
          <span>RAMONA <b>STELLAR</b></span>
        </a>
        <div className="header-actions">
          <nav className="main-nav" aria-label="Navegação principal">
            <a href="#operacao-dubs">Operação Dubs</a>
            <a href="#ramona-stellar">Star Rail</a>
            <a href="#outras-dublagens">Outras dublagens</a>
            <a href="#shorts">Shorts</a>
          </nav>
          <nav className="social-nav" aria-label="Redes sociais">
            <a href="https://www.youtube.com/@StellarRamona/featured" target="_blank" rel="noreferrer" aria-label="YouTube" title="YouTube">
              <SocialIcon network="youtube" />
            </a>
            <a href="https://x.com/RamonaSDubs" target="_blank" rel="noreferrer" aria-label="X" title="X">
              <SocialIcon network="x" />
            </a>
            <a href="https://www.instagram.com/ramonastellardubs/" target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram">
              <SocialIcon network="instagram" />
            </a>
            <a href="https://www.tiktok.com/@ramonastellar" target="_blank" rel="noreferrer" aria-label="TikTok" title="TikTok">
              <SocialIcon network="tiktok" />
            </a>
          </nav>
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'}
            aria-pressed={theme === 'dark'}
            title={theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'}
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            <ThemeIcon theme={theme} />
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="hero-kicker"><span /> DUBLADORA · CANTORA · INTERPRETAÇÃO</p>
              <h1>
                Prazer,
                <br />
                <em>Ramona Stellar.</em>
              </h1>
              <p className="hero-intro">
                “Sua heró... digo, sua dubladora e cantora favorita! Esse é meu portfólio, espero
                que goste!”
              </p>
              <div className="hero-actions">
                <a className="hero-cta" href="#operacao-dubs">
                  Ver meus trabalhos <span aria-hidden="true">↓</span>
                </a>
                <a className="hero-story-link" href="#historia">
                  Descubra mais sobre mim aqui: <strong>Minha história</strong>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="hero-footnote">
                <span className="sound-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></span>
                <span>VOZ, INTERPRETAÇÃO & HISTÓRIAS</span>
              </div>
            </div>
            <div className="hero-sidebar">
              <div className="hero-portrait">
                <div className="portrait-orbit" />
                <img src={ramona} alt="Ramona Stellar, a persona online da dubladora" />
                <div className="portrait-caption">
                  <strong>RAMONA STELLAR</strong>
                </div>
              </div>
            </div>
          </div>
          <a className="scroll-cue" href="#operacao-dubs"><span /> EXPLORAR TRABALHOS</a>
        </section>

        {projects.map((project) => (
          <section className={`portfolio-section ${project.accent}`} id={project.id} key={project.id}>
            <div className="section-heading">
              <div className="section-title-wrap">
                <span className="section-number">{project.number}</span>
                <div>
                  <p className="section-kicker">{project.sectionEyebrow || project.eyebrow}</p>
                  <h2>{project.title}</h2>
                  <p className="section-subtitle">{project.subtitle}</p>
                </div>
              </div>
              <p className="section-description">{project.description}</p>
            </div>
            <div className="video-list">
              {project.videos.map((video, index) => (
                <VideoCard
                  video={video}
                  index={index}
                  accent={project.accent}
                  onPlay={setActiveVideo}
                  key={`${project.id}-${video.title}`}
                />
              ))}
            </div>
            <a className="back-top" href="#inicio">VOLTAR AO INÍCIO <span aria-hidden="true">↑</span></a>
          </section>
        ))}

        <section className="story-section" id="historia" aria-labelledby="story-title">
          <div className="story-heading">
            <p className="section-kicker">A VOZ POR TRÁS DAS PERSONAGENS</p>
            <h2 id="story-title">Prazer,<br /><em>Ramona Stellar.</em></h2>
            <p className="story-motto">Acreditar é minha magia!</p>
          </div>
          <div className="story-copy">
            <p>
              Comecei a dublar em 2024, mas acredito que minha jornada nessa arte começou muito
              antes. Sempre fui uma criança apaixonada por fazer vozes, brincar com as
              possibilidades e interpretar diferentes personalidades. Cresci e descobri na
              dublagem um lugar onde esse talento poderia ser lapidado.
            </p>
            <p>
              Publiquei meu primeiro vídeo em janeiro de 2025. Sozinha e inexperiente, mas com um
              sonho. Com garra (e muita cara de pau), tive meu primeiro estouro dublando
              <strong> Nelliel Tu Odelschwanck</strong>, de Bleach, no canal do Operação Dubs. De
              lá para cá, desenvolvi minhas capacidades vocais, aprendi técnicas e avancei passo
              a passo no meu sonho: alegrar e inspirar todos que ouvirem minha voz.
            </p>
            <p className="story-closing">
              Se você leu até aqui, é porque acredita nele também. E, se acredita, me dê uma
              chance de mostrar como minha voz pode ajudar <strong>você a realizar seus sonhos.</strong>
            </p>
          </div>
        </section>
      </main>

      {activeVideo && (
        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      )}

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#inicio">
          <img className="wordmark-avatar" src={ramonaIcon} alt="" />
          <span>RAMONA <b>STELLAR</b></span>
        </a>
        <p>Feito de voz, coragem e um tantinho de caos.</p>
        <span className="footer-note">PORTFÓLIO DE DUBLAGEM</span>
      </footer>
    </div>
  )
}

export default App
