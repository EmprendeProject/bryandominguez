import { useState } from 'react'
import { CAN_PREFILL, CHANNEL, contactUrl } from '../data/site.js'

/**
 * Formulario sin backend: arma el mensaje y abre el canal de contacto.
 * Con Instagram (que no permite prellenar) copia el mensaje para pegarlo en el chat.
 */
export default function Booking({ intro, fields, subject, action }) {
  const [status, setStatus] = useState('')
  const [draft, setDraft] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const lines = fields
      .map((f) => [f.label, String(data.get(f.name) || '').trim()])
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
    const message = [intro, '', ...lines].join('\n')

    // La ventana se abre antes del await para que el navegador no la bloquee.
    window.open(contactUrl(message, subject), '_blank', 'noopener')
    if (CAN_PREFILL) {
      setStatus(`Abrimos ${CHANNEL} con tu mensaje listo para enviar.`)
      return
    }
    try {
      await navigator.clipboard.writeText(message)
      setStatus('Mensaje copiado. Pégalo en el chat de Instagram que se abrió.')
    } catch {
      setDraft(message)
      setStatus('Copia este mensaje y pégalo en el chat de Instagram:')
    }
  }

  return (
    <form className="booking" onSubmit={onSubmit}>
      {fields.map((f) => (
        <label key={f.name} className={f.wide ? 'is-wide' : ''}>
          <span className="mono">{f.label}</span>
          {f.options ? (
            <select name={f.name} defaultValue={f.options[0]}>
              {f.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : f.type === 'textarea' ? (
            <textarea name={f.name} rows="3" placeholder={f.placeholder} />
          ) : (
            <input
              name={f.name}
              type={f.type || 'text'}
              placeholder={f.placeholder}
              required={f.required}
              autoComplete={f.autoComplete}
            />
          )}
        </label>
      ))}
      <div className="booking__end is-wide">
        <button type="submit" className="btn">
          {action || (CAN_PREFILL ? `Enviar por ${CHANNEL}` : 'Copiar mensaje y abrir Instagram')}
        </button>
        <p role="status">{status}</p>
      </div>
      {draft && <textarea className="is-wide" readOnly rows="6" value={draft} aria-label="Mensaje para copiar" />}
    </form>
  )
}
