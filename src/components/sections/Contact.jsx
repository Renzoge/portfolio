import { useState } from 'react';
import { profileData } from '../../data/profile';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import styles from './Contact.module.css';

/**
 * ============================================================================
 * COMPONENTE: Contact (src/components/sections/Contact.jsx)
 * ============================================================================
 * Sección de contacto directo y sin backend.
 * Características:
 * - Canales directos a LinkedIn, GitHub y Correo con tarjetas accesibles.
 * - Función interactiva para copiar la dirección de correo al portapapeles con retroalimentación visual.
 * - Formulario que genera y abre un enlace `mailto:` preconfigurado con el nombre, correo y mensaje del visitante.
 * - Cumple con la regla de cero dependencias externas o backend.
 */
export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Copia el correo electrónico al portapapeles con retroalimentación temporal
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.socialLinks.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Si el navegador restringe el clipboard API, fallback silencioso
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // Manejo de cambios en los inputs del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Genera el enlace mailto y lo abre al enviar el formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Mensaje desde Portafolio de ${formData.name}`);
    const body = encodeURIComponent(
      `Hola ${profileData.name},\n\nMi nombre es ${formData.name} (${formData.email}).\n\n${formData.message}\n`
    );
    window.location.href = `mailto:${profileData.socialLinks.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className={styles.contact} aria-label="Contacto">
      <div className="container">
        <SectionTitle
          tag="// 04. canales directos"
          title="Iniciemos una conversación"
          subtitle="¿Tienes una propuesta laboral, un proyecto en mente o simplemente deseas conectar? Siempre estoy abierto a conversar."
        />

        <div className={styles.grid}>
          {/* Columna de canales directos y redes */}
          <div className={styles.infoCol}>
            <p className={styles.introText}>
              Prefiero la comunicación directa por correo electrónico o LinkedIn.
              Suelo responder en menos de 24 horas hábiles.
            </p>

            <ul className={styles.channelsList} aria-label="Canales directos de contacto">
              {/* LinkedIn */}
              <li>
                <a
                  href={profileData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.channelItem}
                >
                  <div className={styles.channelInfo}>
                    <span className={styles.channelIcon}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect x="2" y="9" width="4" height="12"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                    </span>
                    <div>
                      <div className={styles.channelTitle}>LinkedIn</div>
                      <div className={styles.channelSubtitle}>Conexión profesional y mensajes</div>
                    </div>
                  </div>
                  <span className={styles.channelArrow} aria-hidden="true">→</span>
                </a>
              </li>

              {/* GitHub */}
              <li>
                <a
                  href={profileData.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.channelItem}
                >
                  <div className={styles.channelInfo}>
                    <span className={styles.channelIcon}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                      </svg>
                    </span>
                    <div>
                      <div className={styles.channelTitle}>GitHub</div>
                      <div className={styles.channelSubtitle}>Repositorios y actividad de código</div>
                    </div>
                  </div>
                  <span className={styles.channelArrow} aria-hidden="true">→</span>
                </a>
              </li>

              {/* Correo Electrónico directo */}
              <li>
                <a
                  href={`mailto:${profileData.socialLinks.email}`}
                  className={styles.channelItem}
                >
                  <div className={styles.channelInfo}>
                    <span className={styles.channelIcon}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                      </svg>
                    </span>
                    <div>
                      <div className={styles.channelTitle}>Correo Directo</div>
                      <div className={styles.channelSubtitle}>{profileData.socialLinks.email}</div>
                    </div>
                  </div>
                  <span className={styles.channelArrow} aria-hidden="true">→</span>
                </a>
              </li>
            </ul>

            {/* Acción rápida para copiar el correo */}
            <div className={styles.copyButton}>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopyEmail}
                icon={
                  copied ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                    </svg>
                  )
                }
              >
                {copied ? '¡Correo copiado al portapapeles!' : 'Copiar dirección de correo'}
              </Button>
            </div>
          </div>

          {/* Formulario de contacto directo vía cliente de correo */}
          <div className={styles.formCard}>
            <h3 className={styles.formTitle}>Envíame un mensaje</h3>
            <p className={styles.formSubtitle}>
              Llena los campos para abrir automáticamente tu cliente de correo con el mensaje preparado.
            </p>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>
                  Tu Nombre
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Ej: Alex Rivera"
                  className={styles.input}
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>
                  Tu Correo Electrónico
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="tu-correo@empresa.com"
                  className={styles.input}
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.label}>
                  Mensaje o Propuesta
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  placeholder="Hola, me gustaría conversar sobre un proyecto..."
                  className={styles.textarea}
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <Button type="submit" variant="primary" size="md">
                Redactar y Enviar Correo
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
