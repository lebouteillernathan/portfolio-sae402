const ProjectCard = ({ project }) => {
  const isPdf = project.type === 'pdf';

  const styles = {
    card: {
      backgroundColor: 'white',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 10px 20px rgba(0,0,0,0.05)',
      transition: 'transform 0.3s ease',
      textAlign: 'left'
    },
    image: {
      width: '100%',
      height: '200px',
      objectFit: 'cover'
    },
    cardBody: {
      padding: '25px'
    },
    techContainer: {
      marginBottom: '15px'
    },
    techBadge: {
      padding: '5px 12px',
      backgroundColor: '#e7f3ff',
      color: '#007bff',
      borderRadius: '20px',
      fontSize: '0.75rem',
      fontWeight: 'bold',
      marginRight: '8px',
      marginBottom: '10px',
      display: 'inline-block'
    },
    title: {
      fontSize: '1.3rem',
      margin: '10px 0',
      color: '#222'
    },
    description: {
      fontSize: '0.9rem',
      color: '#666',
      lineHeight: '1.6',
      marginBottom: '25px',
      minHeight: '50px'
    },
    link: {
      display: 'block',
      width: '100%',
      padding: '12px 0',
      backgroundColor: isPdf ? '#dc3545' : '#28a745',
      color: 'white',
      textDecoration: 'none',
      borderRadius: '10px',
      fontSize: '0.9rem',
      fontWeight: 'bold',
      textAlign: 'center',
      transition: '0.3s',
      border: 'none',
      cursor: 'pointer'
    }
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = 'translateY(-10px)';
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'translateY(0)';
  };

  return (
    <div
      style={styles.card}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img src={project.image} alt={project.title} style={styles.image} />
      <div style={styles.cardBody}>
        <div style={styles.techContainer}>
          {project.technologies.map((tech, index) => (
            <span key={index} style={styles.techBadge}>{tech}</span>
          ))}
        </div>
        <h3 style={styles.title}>{project.title}</h3>
        <p style={styles.description}>{project.description}</p>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          {isPdf ? "📄 Ouvrir le PDF" : "▶ Voir la démo"}
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
