import { useState } from 'react'

const SOLO_LETRAS = /[^A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]/g
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const inicial = { nombre: '', apellidos: '', correo: '', telefono: '', descripcion: '' }

export default function ContactForm() {
  const [values, setValues] = useState(inicial)
  const [errors, setErrors] = useState({})
  const [enviado, setEnviado] = useState(false)

  const cambiar = (e) => {
    const { name, value } = e.target
    let limpio = value
    if (name === 'nombre' || name === 'apellidos') limpio = value.replace(SOLO_LETRAS, '').slice(0, 20)
    if (name === 'telefono') limpio = value.replace(/\D/g, '')
    setValues({ ...values, [name]: limpio })
    setEnviado(false)
  }

  const validar = () => {
    const err = {}
    Object.entries(values).forEach(([k, v]) => {
      if (!v.trim()) err[k] = 'Este campo es obligatorio'
    })
    if (values.correo && !EMAIL.test(values.correo)) err.correo = 'Correo no válido'
    return err
  }

  const enviar = (e) => {
    e.preventDefault()
    const err = validar()
    setErrors(err)
    if (Object.keys(err).length === 0) {
      setEnviado(true)
      setValues(inicial)
    }
  }

  const campo = (name, label, props = {}) => (
    <label>
      {label}
      <input name={name} value={values[name]} onChange={cambiar} {...props} />
      {errors[name] && <span className="error">{errors[name]}</span>}
    </label>
  )

  return (
    <form className="contact-form" onSubmit={enviar} noValidate>
      <h2>Formulario de contacto</h2>
      {campo('nombre', 'Nombre', { maxLength: 20 })}
      {campo('apellidos', 'Apellidos', { maxLength: 20 })}
      {campo('correo', 'Correo', { type: 'email' })}
      {campo('telefono', 'Teléfono', { inputMode: 'numeric' })}
      <label>
        Descripción del proyecto
        <textarea name="descripcion" rows="4" value={values.descripcion} onChange={cambiar} />
        {errors.descripcion && <span className="error">{errors.descripcion}</span>}
      </label>
      <button className="btn btn-primario" type="submit">Enviar información</button>
      {enviado && <p className="exito">✅ ¡Gracias! Recibimos tu información y te contactaremos pronto.</p>}
    </form>
  )
}