import { useState, useEffect, useRef } from 'react';
import ProjectCard from './ProjectCard';
import { projectsData } from '../data/projectsData';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const sectionRef = useRef(null);
    const gridRef = useRef(null);

    useEffect(() => {
        setProjects(projectsData);
    }, []);

    const scrollToProjectsGrid = () => {
        gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const styles = {
        section: {
            padding: 'clamp(30px, 8vw, 80px) clamp(20px, 5vw, 10%)',
            backgroundColor: '#f4f7f6',
            textAlign: 'center',
            minHeight: '100vh'
        },
        header: {
            marginBottom: '50px'
        },
        headerBtn: {
            padding: '10px 20px',
            border: '1px solid #007bff',
            borderRadius: '25px',
            backgroundColor: '#e7f3ff',
            color: '#007bff',
            fontWeight: 'bold',
            cursor: 'pointer'
        },
        statsContainer: {
            display: 'flex',
            justifyContent: 'center',
            gap: '30px',
            marginBottom: '50px',
            flexWrap: 'wrap'
        },
        statBox: {
            backgroundColor: 'white',
            padding: '15px 30px',
            borderRadius: '12px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
            minWidth: '140px'
        },
        statNum: { display: 'block', fontSize: '1.8rem', fontWeight: 'bold', color: '#007bff' },
        statLabel: { fontSize: '0.8rem', color: '#666', textTransform: 'uppercase', letterSpacing: '1px' },
        grid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '40px'
        }
    };

    return (
        <section style={styles.section} id="projects" ref={sectionRef}>
            <div style={styles.header}>
                <h1 style={{ fontSize: '3rem', marginBottom: '10px', marginTop: '0' }}>
                    Mes Réalisations
                </h1>
                <p style={{ color: '#666', fontSize: '1.1rem' }}>
                    Découvrez mes projets en vidéo ou document PDF.
                </p>
                <button style={styles.headerBtn} onClick={scrollToProjectsGrid}>Voir les cartes projets</button>
            </div>

            <div style={styles.statsContainer}>
                <div style={styles.statBox}>
                    <span style={styles.statNum}>6</span>
                    <span style={styles.statLabel}>Projets</span>
                </div>
                <div style={styles.statBox}>
                    <span style={styles.statNum}>2</span>
                    <span style={styles.statLabel}>Ans en MMI</span>
                </div>
                <div style={styles.statBox}>
                    <span style={styles.statNum}>100%</span>
                    <span style={styles.statLabel}>Passionné</span>
                </div>
            </div>

            <div style={styles.grid} ref={gridRef}>
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </section>
    );
};

export default Projects;