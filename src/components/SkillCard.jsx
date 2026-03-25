const SkillCard = ({ skill, isActive, onToggle }) => {
  const styles = {
    card: {
      textAlign: 'left',
      padding: '20px',
      border: isActive ? '2px solid #007bff' : '1px solid #eee',
      borderRadius: '15px',
      backgroundColor: isActive ? '#f0f7ff' : 'white',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      overflow: 'hidden'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      fontWeight: 'bold'
    },
    barBg: {
      height: '12px',
      backgroundColor: '#e9ecef',
      borderRadius: '6px',
      marginTop: '12px'
    },
    barFill: {
      width: skill.level,
      height: '100%',
      backgroundColor: skill.color,
      borderRadius: '6px',
      transition: 'width 1s ease-in-out'
    },
    infoContainer: {
      maxHeight: isActive ? '100px' : '0',
      opacity: isActive ? '1' : '0',
      transition: 'all 0.5s ease-in-out',
      marginTop: isActive ? '15px' : '0',
      fontSize: '0.85rem',
      color: '#555',
      fontStyle: 'italic',
      overflow: 'hidden'
    }
  };

  return (
    <div style={styles.card} onClick={onToggle}>
      <div style={styles.header}>
        <span>{skill.name}</span>
        <span>{skill.level}</span>
      </div>
      <div style={styles.barBg}>
        <div style={styles.barFill}></div>
      </div>
      <div style={styles.infoContainer}>
        {skill.details}
      </div>
    </div>
  );
};

export default SkillCard;
