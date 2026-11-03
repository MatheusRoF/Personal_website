import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Cover from './Cover';
import styles from '../Styles/projectCard.module.css';

export default function ProjectCard({ projeto }) {
  return (
    <article className={styles.card}>
      <Cover src={projeto.imageSrc} alt={`Prévia do projeto ${projeto.title}`} tipo={projeto.tipo} />
      <div className={styles.body}>
        <h3 className={styles.title}>
          {/* O link cobre o card inteiro (ver ::after no CSS) */}
          <Link href={`/projetos/${projeto.slug}`} className={styles.titleLink}>
            {projeto.title}
          </Link>
        </h3>
        <p className={styles.description}>{projeto.description}</p>
        <div className={styles.tags}>
          {projeto.technologies.slice(0, 3).map((tech) => (
            <span key={tech} className="chip">{tech}</span>
          ))}
        </div>
        <span className={styles.more} aria-hidden="true">
          Ver detalhes <ArrowRight size={16} />
        </span>
      </div>
    </article>
  );
}
