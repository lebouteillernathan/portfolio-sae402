import aboutPhoto from '../images/profile.jpg';
import { aboutData } from '../data/aboutData';

const About = () => {
  const styles = {
    section: {
      padding: 'clamp(30px, 8vw, 80px) clamp(20px, 5vw, 10%)',
      fontFamily: 'Arial, sans-serif',
      color: '#333',
      backgroundColor: '#fff',
      minHeight: '100vh'
    },
    title: {
      textAlign: 'center',
      fontSize: 'clamp(2rem, 5vw, 2.5rem)',
      marginBottom: '30px',
      borderBottom: '1px solid #ddd',
      paddingBottom: '15px'
    },
    container: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '40px',
      marginTop: '40px',
      flexWrap: 'wrap',
      justifyContent: 'center'
    },
    photoContainer: {
      flex: '0 0 min(250px, 40%)',
      height: 'min(250px, 40vw)',
      borderRadius: '50%',
      border: '2px solid #007bff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      backgroundColor: '#eee',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    },
    photo: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    },
    content: {
      flex: '1',
      minWidth: 'min(100%, 400px)'
    },
    infoBlock: {
      marginBottom: '25px'
    },
    label: {
      fontWeight: 'bold',
      fontSize: '1.1rem',
      marginRight: '10px',
      color: '#007bff',
      display: 'block',
      marginBottom: '8px'
    },
    text: {
      color: '#555',
      lineHeight: '1.6',
      fontSize: '1rem'
    },
    statsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
      gap: '15px',
      marginTop: '40px',
      marginBottom: '40px',
      maxWidth: '600px',
      margin: '40px auto'
    },
    statBox: {
      backgroundColor: '#f0f7ff',
      padding: '20px',
      borderRadius: '12px',
      border: '1px solid #007bff',
      textAlign: 'center'
    },
    statValue: {
      fontSize: 'clamp(1.5rem, 4vw, 2rem)',
      fontWeight: 'bold',
      color: '#007bff',
      marginBottom: '8px'
    },
    statLabel: {
      fontSize: '0.75rem',
      color: '#666',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    skillsContainer: {
      marginTop: '30px'
    },
    skillsTitle: {
      fontWeight: 'bold',
      fontSize: '1.2rem',
      marginBottom: '15px',
      color: '#333'
    },
    badgeGroup: {
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap',
      justifyContent: 'flex-start'
    },
    badge: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '10px 16px',
      border: '1px solid #007bff',
      borderRadius: '8px',
      backgroundColor: '#f0f7ff',
      color: '#007bff',
      fontSize: '0.9rem',
      fontWeight: '500',
      textAlign: 'center',
      transition: 'all 0.3s ease',
      boxShadow: '2px 2px 5px rgba(0,0,0,0.05)',
      cursor: 'pointer',
      whiteSpace: 'nowrap'
    }
  };

  return (
    <section style={styles.section}>
      <h1 style={styles.title}>À propos</h1>
      
      <div style={styles.statsContainer}>
        {aboutData.stats.map((stat, index) => (
          <div key={index} style={styles.statBox}>
            <div style={styles.statValue}>{stat.value}</div>
            <div style={styles.statLabel}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={styles.container}>
        <div style={styles.photoContainer}>
          <img src={aboutPhoto} alt="Nathan Lebouteiller" style={styles.photo} />
        </div>

        <div style={styles.content}>
          <div style={styles.infoBlock}>
            <span style={styles.label}>Qui je suis</span>
            <p style={styles.text}>
              {aboutData.personalInfo.description}
            </p>
          </div>

          <div style={styles.infoBlock}>
            <span style={styles.label}>Mon parcours</span>
            <p style={styles.text}>
              {aboutData.personalInfo.education}
            </p>
          </div>

          <div style={styles.infoBlock}>
            <span style={styles.label}>Mes objectifs</span>
            <p style={styles.text}>
              {aboutData.personalInfo.interests}
            </p>
          </div>

          <div style={styles.skillsContainer}>
            <p style={styles.skillsTitle}>Compétences principales</p>
            <div style={styles.badgeGroup}>
              {aboutData.skills.map((skill, index) => (
                <div 
                  key={index} 
                  style={styles.badge}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#007bff';
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#f0f7ff';
                    e.currentTarget.style.color = '#007bff';
                  }}
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;