import { useEffect, useId, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import logoNotiUrba from '../assets/logo-notiurba-transparente.png'
import './VentanaCarga.css'

const TEXTOS = {
  registro: {
    title: 'Creando tu cuenta...',
    description: 'Preparando tu acceso a NotiUrba.',
    progressLabel: 'Creando la cuenta',
  },
  login: {
    title: 'Iniciando sesión...',
    description: 'Estamos verificando tu acceso.',
    progressLabel: 'Verificando el acceso',
  },
  reporte: {
    title: 'Procesando tu reporte...',
    description: 'Estamos guardando la información de tu reporte.',
    progressLabel: 'Guardando la información del reporte',
  },
}

export default function VentanaCarga({ variante, progreso }) {
  const id = useId()
  const dialogo = useRef(null)
  const { title, description, progressLabel } = TEXTOS[variante]

  useEffect(() => {
    // Las hojas de confirmación se cierran en sus efectos antes de abrir la carga.
    dialogo.current.showModal()
  }, [])

  useLayoutEffect(() => {
    const elemento = dialogo.current
    // Cerrar antes de retirar el elemento permite al navegador restituir el foco.
    return () => elemento.close()
  }, [])

  return createPortal(
    <dialog
      ref={dialogo}
      onCancel={evento => evento.preventDefault()}
      onKeyDown={evento => {
        if (evento.key === 'Tab') evento.preventDefault()
      }}
      className={`nu-carga-loading-window nu-carga-loading-window--${variante}`}
      aria-labelledby={`${id}-title`}
      aria-describedby={`${id}-description`}
    >
      <div className="nu-carga-loading-visual">
        <svg
          className="nu-carga-city-map"
          viewBox="0 0 360 220"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          aria-hidden="true"
        >
          <path className="nu-carga-city-map__road" d="M-24 177 70 119 148 133 238 70 384 105" />
          <path className="nu-carga-city-map__road" d="M42-20 83 52 70 119 91 240" />
          <path className="nu-carga-city-map__road" d="M272-20 258 32 238 70 266 240" />
          <path className="nu-carga-city-map__street" d="M-10 48 83 52 177 25 258 32 372 9" />
          <path className="nu-carga-city-map__street" d="M-12 206 91 186 180 199 266 176 372 193" />
          <path className="nu-carga-city-map__street" d="M148 133 180 199M177 25 148 133M70 119-4 102" />
          <path className="nu-carga-city-map__route" d="M-24 177 70 119 148 133 238 70 384 105" />
        </svg>

        <div className="nu-carga-radar-field" aria-hidden="true">
          <span className="nu-carga-radar-ring" />
          <span className="nu-carga-radar-ring" />
          <span className="nu-carga-radar-ring" />
        </div>

        <span className="nu-carga-signal-dot nu-carga-signal-dot--one" aria-hidden="true" />
        <span className="nu-carga-signal-dot nu-carga-signal-dot--two" aria-hidden="true" />
        <span className="nu-carga-signal-dot nu-carga-signal-dot--three" aria-hidden="true" />

        <div className="nu-carga-loading-logo-motion">
          <img
            className="nu-carga-loading-logo"
            src={logoNotiUrba}
            alt="NotiUrba"
            width="1265"
            height="1244"
            draggable="false"
          />
        </div>
      </div>

      <div className="nu-carga-loading-copy">
        <h2 id={`${id}-title`} className="nu-carga-loading-title">
          {title}
        </h2>
        <p id={`${id}-description`} className="nu-carga-loading-description">
          {description}
        </p>
        <div className="nu-carga-loading-progress" role="progressbar" aria-label={progressLabel}>
          <span className="nu-carga-loading-progress__indicator" />
        </div>
        {variante === 'reporte' && (
          <span className="nu-carga-loading-etapa" role="status">{progreso}</span>
        )}
      </div>
    </dialog>,
    document.body,
  )
}
