import Link from 'next/link';
import { ArrowUpRight, ChevronDown, Trophy } from 'lucide-react';
import Seo from '../components/Seo';
import Timeline from '../components/Timeline';
import { experiencias } from '../data/experiencias';
import { projetos } from '../data/projetos';
import styles from '../Styles/experiencias.module.css';

const gruposHabilidades = [
  ['tecnologias', 'Tecnologias'],
  ['ferramentas', 'Ferramentas'],
  ['competencias', 'Competências'],
];

export async function getStaticProps() {
  // Só os títulos: evita levar as descrições longas dos projetos para o bundle da página
  const titulos = Object.fromEntries(projetos.map((p) => [p.slug, p.title]));
  return { props: { titulos } };
}

function DetalhesExperiencia({ exp, titulos }) {
  const [, ...responsabilidades] = exp.descricao;

  return (
    <div className={styles.details}>
      {exp.projetos?.length > 0 && (
        <div className={styles.block}>
          <h4 className={styles.blockTitle}>Projetos</h4>
          <div className={styles.projectLinks}>
            {exp.projetos.map((slug) => (
              <Link key={slug} href={`/projetos/${slug}`} className={styles.projectLink}>
                {titulos[slug]} <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      )}

      {exp.conquistas?.length > 0 && (
        <div className={styles.block}>
          <h4 className={styles.blockTitle}>Principais conquistas</h4>
          <ul className={styles.achievements}>
            {exp.conquistas.map((item) => (
              <li key={item}>
                <Trophy size={16} aria-hidden="true" className={styles.achievementIcon} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {responsabilidades.length > 0 && (
        <details className={styles.disclosure}>
          <summary>
            Responsabilidades ({responsabilidades.length})
            <ChevronDown size={18} aria-hidden="true" className={styles.chevron} />
          </summary>
          <ul className={styles.bullets}>
            {responsabilidades.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>
      )}

      <div className={styles.skills}>
        {gruposHabilidades.map(([chave, rotulo]) =>
          exp.habilidades?.[chave]?.length > 0 ? (
            <div key={chave} className={styles.skillGroup}>
              <span className={styles.skillLabel}>{rotulo}</span>
              <div className={styles.chips}>
                {exp.habilidades[chave].map((skill) => (
                  <span key={skill} className="chip">{skill}</span>
                ))}
              </div>
            </div>
          ) : null,
        )}
      </div>
    </div>
  );
}

export default function Experiencias({ titulos }) {
  const items = experiencias.map((exp, index) => ({
    key: exp.id,
    periodo: exp.periodo,
    titulo: exp.titulo,
    subtitulo: exp.local ? `${exp.empresa} · ${exp.local}` : exp.empresa,
    texto: exp.descricao[0],
    atual: index === 0,
    children: <DetalhesExperiencia exp={exp} titulos={titulos} />,
  }));

  return (
    <>
      <Seo title="Experiência" description="Trajetória profissional de Matheus Rodrigues Ferreira em desenvolvimento, logística e suporte de TI." />

      <div className="container">
        <header className="page-header">
          <span className="eyebrow">Experiência</span>
          <h1>Trajetória profissional</h1>
          <p>Desenvolvimento de sistemas no setor público, projetos freelancer, logística orientada a dados, suporte técnico e ensino.</p>
        </header>

        <div className={styles.timelineWrap}>
          <Timeline items={items} size="lg" />
        </div>
      </div>
    </>
  );
}
