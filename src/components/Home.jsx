import { useNavigate } from 'react-router-dom';
import profileImage from '../images/profile.jpg';

const Home = () => {
  const navigate = useNavigate();

  const styles = {
    section: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'clamp(40px, 10vw, 100px) clamp(20px, 5vw, 10%)',
      gap: 'clamp(20px, 5vw, 80px)',
      minHeight: '70vh',
      flexWrap: 'wrap'
    },
    textContent: {
      maxWidth: '500px',
      flex: '1',
      minWidth: '250px'
    },
    title: { 
      fontSize: 'clamp(1.8rem, 5vw, 2.8rem)', 
      margin: '0', 
      color: '#1a1a1a',
      lineHeight: '1.2'
    },
    subtitle: { 
      fontSize: 'clamp(1rem, 3vw, 1.4rem)', 
      color: '#007bff', 
      margin: '10px 0 20px 0',
      fontWeight: '600'
    },
    description: {
      color: '#555',
      lineHeight: '1.6',
      fontSize: 'clamp(0.9rem, 2vw, 1rem)',
      marginBottom: '25px'
    },
    button: {
      padding: '12px 25px',
      backgroundColor: '#007bff',
      color: 'white',
      border: 'none',
      borderRadius: '25px',
      fontWeight: 'bold',
      cursor: 'pointer',
      boxShadow: '0 4px 15px rgba(0,123,255,0.3)',
      fontSize: 'clamp(0.9rem, 2vw, 1rem)',
      transition: 'all 0.3s ease'
    },
    imageContainer: {
      flex: '1',
      display: 'flex',
      justifyContent: 'center',
      minWidth: '250px'
    },
    image: {
      width: 'clamp(200px, 30vw, 300px)',
      height: 'clamp(200px, 30vw, 300px)',
      borderRadius: '50%',
      objectFit: 'cover',
      border: '4px solid #007bff',
      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
      transition: 'transform 0.3s ease'
    }
  };

  return (
    <section style={styles.section}>
      <div style={styles.textContent}>
        <h1 style={styles.title}>Nathan Lebouteiller</h1>
        <h2 style={styles.subtitle}>Développeur Web / Étudiant MMI</h2>
        <p style={styles.description}>
          Passionné par le développement web et la création d'interfaces modernes. 
          Bienvenue sur mon portfolio conçu pour la SAÉ402.
        </p>
        <button 
          style={styles.button}
          onClick={() => navigate('/projects')}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#0056b3';
            e.target.style.boxShadow = '0 6px 20px rgba(0,123,255,0.5)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#007bff';
            e.target.style.boxShadow = '0 4px 15px rgba(0,123,255,0.3)';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          Découvrir mes projets
        </button>
      </div>

      <div style={styles.imageContainer}>
        <img 
          src={profileImage}
          alt="Nathan Lebouteiller"
          style={styles.image}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        />
      </div>
    </section>
  );
};

export default Home;