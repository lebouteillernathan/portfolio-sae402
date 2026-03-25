import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  const styles = {
    section: {
      padding: 'clamp(30px, 8vw, 80px) clamp(20px, 5vw, 10%)',
      backgroundColor: '#f4f7f6',
      minHeight: '100vh',
      textAlign: 'center'
    },
    title: {
      fontSize: 'clamp(2rem, 5vw, 3rem)',
      marginBottom: '10px',
      color: '#333',
      marginTop: '0'
    },
    subtitle: {
      fontSize: '1.1rem',
      color: '#666',
      marginBottom: '50px'
    },
    container: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '40px',
      maxWidth: '1200px',
      margin: '0 auto',
      alignItems: 'start'
    },
    infosBox: {
      textAlign: 'left'
    },
    infoCard: {
      backgroundColor: 'white',
      padding: '25px',
      borderRadius: '15px',
      marginBottom: '20px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
      transition: 'all 0.3s ease'
    },
    infoCardTitle: {
      fontSize: '1.2rem',
      fontWeight: 'bold',
      color: '#007bff',
      marginBottom: '10px'
    },
    infoCardText: {
      color: '#666',
      lineHeight: '1.6',
      margin: '0'
    },
    formContainer: {
      backgroundColor: 'white',
      padding: '40px',
      borderRadius: '20px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
    },
    formGroup: {
      marginBottom: '20px',
      textAlign: 'left'
    },
    label: {
      display: 'block',
      fontWeight: 'bold',
      marginBottom: '8px',
      color: '#333'
    },
    input: {
      width: '100%',
      padding: '12px 15px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      fontSize: '1rem',
      boxSizing: 'border-box',
      transition: 'border-color 0.3s',
      fontFamily: 'Arial, sans-serif'
    },
    textarea: {
      width: '100%',
      padding: '12px 15px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      fontSize: '1rem',
      minHeight: '150px',
      boxSizing: 'border-box',
      fontFamily: 'Arial, sans-serif',
      resize: 'vertical'
    },
    button: {
      width: '100%',
      padding: '12px',
      backgroundColor: '#007bff',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '1rem',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'background-color 0.3s'
    },
    successMessage: {
      backgroundColor: '#d4edda',
      color: '#155724',
      padding: '15px',
      borderRadius: '8px',
      marginBottom: '20px',
      border: '1px solid #c3e6cb'
    }
  };

  const mediaQuery = window.innerWidth <= 768;
  if (mediaQuery) {
    styles.container.gridTemplateColumns = '1fr';
  }

  return (
    <section style={styles.section}>
      <h1 style={styles.title}>Me Contacter</h1>
      <p style={styles.subtitle}>Des questions ou une proposition ? N'hésitez pas à me contacter !</p>

      <div style={styles.container}>
        <div style={styles.infosBox}>
          <div
            style={styles.infoCard}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,123,255,0.2)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.05)'}
          >
            <div style={styles.infoCardTitle}>📧 Email</div>
            <p style={styles.infoCardText}>
              <a href="mailto:nathan.lebouteiller@gmail.com" style={{ color: '#007bff', textDecoration: 'none' }}>
                nathan.lebouteiller@gmail.com
              </a>
            </p>
          </div>

          <div
            style={styles.infoCard}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,123,255,0.2)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.05)'}
          >
            <div style={styles.infoCardTitle}>📱 Téléphone</div>
            <p style={styles.infoCardText}>
              <a href="tel:+33622193373" style={{ color: '#007bff', textDecoration: 'none' }}>
                +33 6 22 19 33 73
              </a>
            </p>
          </div>

          <div
            style={styles.infoCard}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,123,255,0.2)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.05)'}
          >
            <div style={styles.infoCardTitle}>🔗 Réseaux sociaux</div>
            <p style={styles.infoCardText}>
              <a href="https://www.linkedin.com/in/nathan-lebouteiller-b428bb294" target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', textDecoration: 'none', marginRight: '15px' }}>
                LinkedIn
              </a>
              <a href="https://github.com/lebouteillernathan" target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', textDecoration: 'none' }}>
                GitHub
              </a>
            </p>
          </div>

          <div
            style={styles.infoCard}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,123,255,0.2)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.05)'}
          >
            <div style={styles.infoCardTitle}>📍 Localisation</div>
            <p style={styles.infoCardText}>
              Normandie, France
            </p>
          </div>
        </div>

        <div style={styles.formContainer}>
          {submitted && (
            <div style={styles.successMessage}>
              ✅ Merci ! Votre message a été envoyé avec succès.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={styles.formGroup}>
              <label htmlFor="name" style={styles.label}>Nom</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                style={styles.input}
                placeholder="Votre nom"
                required
                onFocus={(e) => e.target.style.borderColor = '#007bff'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              />
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="email" style={styles.label}>Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                style={styles.input}
                placeholder="Votre email"
                required
                onFocus={(e) => e.target.style.borderColor = '#007bff'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              />
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="subject" style={styles.label}>Sujet</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                style={styles.input}
                placeholder="Sujet de votre message"
                onFocus={(e) => e.target.style.borderColor = '#007bff'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              />
            </div>

            <div style={styles.formGroup}>
              <label htmlFor="message" style={styles.label}>Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                style={styles.textarea}
                placeholder="Votre message..."
                required
                onFocus={(e) => e.target.style.borderColor = '#007bff'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              />
            </div>

            <button
              type="submit"
              style={styles.button}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#0056b3'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#007bff'}
            >
              Envoyer mon message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
