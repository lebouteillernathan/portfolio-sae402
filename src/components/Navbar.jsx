import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const styles = {
    nav: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 clamp(20px, 5vw, 50px)',
      height: '70px',
      backgroundColor: '#ffffff',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    },
    logo: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#007bff',
      textDecoration: 'none',
      transition: 'transform 0.2s',
      cursor: 'pointer'
    },
    links: {
      display: 'flex',
      gap: 'clamp(15px, 3vw, 30px)',
      alignItems: 'center'
    },
    link: (isActive) => ({
      textDecoration: 'none',
      color: isActive ? '#007bff' : '#333',
      fontWeight: isActive ? '700' : '500',
      fontSize: 'clamp(0.85rem, 2vw, 1rem)',
      transition: 'all 0.3s ease',
      paddingBottom: '5px',
      borderBottom: isActive ? '2px solid #007bff' : '2px solid transparent',
      cursor: 'pointer'
    })
  };

  return (
    <nav style={styles.nav}>
      <Link 
        to="/" 
        style={styles.logo}
        onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
      >
        NL.
      </Link>
      <div style={styles.links}>
        {[
          { path: '/', label: 'Accueil' },
          { path: '/about', label: 'À propos' },
          { path: '/skills', label: 'Compétences' },
          { path: '/projects', label: 'Projets' },
          { path: '/contact', label: 'Contact' }
        ].map(({ path, label }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              style={styles.link(isActive)}
              onMouseEnter={(e) => !isActive && (e.target.style.color = '#007bff')}
              onMouseLeave={(e) => !isActive && (e.target.style.color = '#333')}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;