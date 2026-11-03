import Seo from '../../components/Seo';
import ProjectCard from '../../components/ProjectCard';
import { projetos } from '../../data/projetos';
import { withExistingImages } from '../../utils/publicAssets';
import styles from '../../Styles/projetos.module.css';

export async function getStaticProps() {
  return { props: { projetos: projetos.map(withExistingImages) } };
}

export default function Projetos({ projetos }) {
  return (
    <>
      <Seo title="Projetos" description="Projetos web, mobile e de automação desenvolvidos por Matheus Rodrigues Ferreira." />

      <div className="container">
        <header className="page-header">
          <span className="eyebrow">Projetos</span>
          <h1>O que eu já construí</h1>
          <p>Aplicações web, apps mobile e automações. Clique em um projeto para ver detalhes, tecnologias e telas.</p>
        </header>

        <div className={styles.grid}>
          {projetos.map((projeto) => (
            <ProjectCard key={projeto.id} projeto={projeto} />
          ))}
        </div>
      </div>
    </>
  );
}
