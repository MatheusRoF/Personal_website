import { CalendarDays, Clock } from 'lucide-react';
import Seo from '../components/Seo';
import Cover from '../components/Cover';
import { certificados } from '../data/certificados';
import { withExistingImages } from '../utils/publicAssets';
import styles from '../Styles/certificados.module.css';

export async function getStaticProps() {
  return { props: { certificados: certificados.map(withExistingImages) } };
}

export default function Certificados({ certificados }) {
  return (
    <>
      <Seo title="Certificados" description="Cursos e certificações de Matheus Rodrigues Ferreira." />

      <div className="container">
        <header className="page-header">
          <span className="eyebrow">Certificados</span>
          <h1>Cursos e certificações</h1>
          <p>Formações complementares que ampliaram minha base técnica.</p>
        </header>

        <div className={styles.grid}>
          {certificados.map((cert) => (
            <article key={cert.id} className={styles.card}>
              <Cover src={cert.imageSrc} alt={`Certificado: ${cert.title}`} tipo="certificado" fit="contain" />
              <div className={styles.body}>
                <span className="eyebrow">{cert.category}</span>
                <h2 className={styles.title}>{cert.title}</h2>
                <p className={styles.institution}>{cert.institution}</p>
                <div className={styles.meta}>
                  <span>
                    <CalendarDays size={15} aria-hidden="true" /> {cert.date}
                  </span>
                  <span>
                    <Clock size={15} aria-hidden="true" /> {cert.duration}
                  </span>
                </div>
                <div className={styles.tags}>
                  {cert.skills.map((skill) => (
                    <span key={skill} className="chip">{skill}</span>
                  ))}
                </div>
                {cert.projects?.length > 0 && (
                  <div className={styles.projects}>
                    <span className={styles.projectsLabel}>Projetos do curso</span>
                    <ul>
                      {cert.projects.map((project) => (
                        <li key={project}>{project}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
