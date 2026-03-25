import { useRef, useState } from 'react';
import SkillCard from './SkillCard';
import { skillsData } from '../data/skillsData';

const Skills = () => {
  const [filter, setFilter] = useState('all');
  const [activeInfo, setActiveInfo] = useState(null);
  const [searchTerm, setSearchTerm] = useState(''); 
  const extraSectionRef = useRef(null);

  const filteredSkills = skillsData.technical.filter(s => {
    const matchesCategory = filter === 'all' || s.category === filter;
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const scrollToExtras = () => {
    extraSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const styles = {
    section: { 
      padding: 'clamp(30px, 8vw, 80px) clamp(20px, 5vw, 10%)', 
      textAlign: 'center', 
      backgroundColor: '#fff',
      minHeight: '100vh' 
    },
    header: { marginBottom: '30px' },
    searchContainer: { marginBottom: '30px' },
    searchInput: {
      padding: '12px 25px',
      width: '100%',
      maxWidth: '400px',
      borderRadius: '25px',
      border: '1px solid #ddd',
      fontSize: '1rem',
      outline: 'none',
      transition: 'border-color 0.3s',
      boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
    },
    filterBar: { marginBottom: '40px', display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' },
    helperBtn: {
      padding: '10px 20px',
      cursor: 'pointer',
      borderRadius: '25px',
      border: '1px solid #17a2b8',
      backgroundColor: '#e8f9fc',
      color: '#0b7285',
      fontWeight: 'bold'
    },
    btn: (active) => ({
      padding: '10px 25px',
      cursor: 'pointer',
      borderRadius: '25px',
      border: '2px solid #007bff',
      backgroundColor: active ? '#007bff' : 'white',
      color: active ? 'white' : '#007bff',
      fontWeight: 'bold',
      transition: '0.3s'
    }),
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '25px',
      marginBottom: '50px'
    },
    extraSection: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '40px',
      marginTop: '40px',
      borderTop: '1px solid #eee',
      paddingTop: '40px'
    },
    tagContainer: { display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginTop: '15px' },
    tag: { padding: '8px 15px', backgroundColor: '#343a40', color: 'white', borderRadius: '5px', fontSize: '0.8rem' }
  };

  return (
    <section style={styles.section}>
      <div style={styles.header}>
        <h1 style={{ fontSize: '3rem', marginBottom: '10px', marginTop: 0 }}>Mes Compétences</h1>
        <p style={{ color: '#666' }}>Utilisez les filtres ou la recherche pour explorer mes savoir-faire.</p>
      </div>

      <div style={styles.searchContainer}>
        <input 
          type="text"
          placeholder="Rechercher (ex: React, Photoshop...)"
          style={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={(e) => e.target.style.borderColor = '#007bff'}
          onBlur={(e) => e.target.style.borderColor = '#ddd'}
        />
      </div>

      <div style={styles.filterBar}>
        <button style={styles.btn(filter === 'all')} onClick={() => setFilter('all')}>Tous</button>
        <button style={styles.btn(filter === 'dev')} onClick={() => setFilter('dev')}>Développement</button>
        <button style={styles.btn(filter === 'design')} onClick={() => setFilter('design')}>Design</button>
        <button style={styles.helperBtn} onClick={scrollToExtras}>Aller aux sections outils</button>
      </div>

      <div style={styles.grid}>
        {filteredSkills.length > 0 ? (
          filteredSkills.map((skill, index) => {
            const isActive = activeInfo === skill.name;
            return (
              <SkillCard
                key={index}
                skill={skill}
                isActive={isActive}
                onToggle={() => setActiveInfo(isActive ? null : skill.name)}
              />
            );
          })
        ) : (
          <p style={{ gridColumn: '1/-1', color: '#999', marginTop: '20px' }}>
            Aucune compétence ne correspond à votre recherche.
          </p>
        )}
      </div>

      <div style={styles.extraSection} ref={extraSectionRef}>
        <div>
          <h3 style={{ marginTop: 0 }}>Outils & Environnement</h3>
          <div style={styles.tagContainer}>
            {skillsData.tools.map((tool, i) => (
              <span key={i} style={styles.tag}>{tool}</span>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{ marginTop: 0 }}>Soft Skills</h3>
          <div style={styles.tagContainer}>
            {skillsData.softSkills.map((soft, i) => (
              <span key={i} style={{ ...styles.tag, backgroundColor: '#007bff' }}>{soft}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;