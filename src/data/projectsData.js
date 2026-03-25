import img1 from '../images/1.png';
import img2 from '../images/2.png';
import img3 from '../images/3.png';
import img4 from '../images/4.png';
import img5 from '../images/5.png';
import img6 from '../images/6.png';

export const projectsData = [
    {
        id: 1,
        title: "La Clinique Numérique",
        technologies: ["Wordpress", "Communication"],
        description: "Un média en ligne dédié à la santé et à la technologie (Articles, Teasers, IA).",
        image: img1,
        link: "https://youtu.be/odh4WFBBYew",
        type: "video"
    },
    {
        id: 2,
        title: "Application Météo",
        technologies: ["JavaScript", "API"],
        description: "Consultation météo en temps réel avec géolocalisation via API.",
        image: img2,
        link: "https://youtu.be/5-oqx-cqD7I",
        type: "video"
    },
    {
        id: 3,
        title: "Ranked Numeric",
        technologies: ["HTML/CSS", "PHP/SQL"],
        description: "Plateforme de location de films avec gestion de base de données SQL.",
        image: img3,
        link: "https://youtu.be/Rxfm9bJgoMg",
        type: "video"
    },
    {
        id: 4,
        title: "QuickStorage",
        technologies: ["Communication", "Premiere Pro"],
        description: "Vidéo de promotion pour un produit fictif dans le but d'obtenir une levée de fonds.",
        image: img4,
        link: "https://youtu.be/_mYUWRYraFI",
        type: "video"
    },
    {
        id: 5,
        title: "Article de journal",
        technologies: ["Rédaction", "InDesign"],
        description: "Rédaction d'un article de journal sur un objet au choix (ici un porte-clés).",
        image: img5,
        link: "/article.pdf",
        type: "pdf"
    },
    {
        id: 6,
        title: "Fiche métier",
        technologies: ["Rédaction", "Communication"],
        description: "Création d'une affiche sur le métier de webmaster, avec présentation et interview.",
        image: img6,
        link: "/fiche-metier.pdf",
        type: "pdf"
    }
];
