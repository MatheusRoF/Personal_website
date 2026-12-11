import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Check, ChevronLeft, ChevronRight, ExternalLink, Layers, Lock, ShieldCheck, X } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Seo from '../../components/Seo';
import Cover from '../../components/Cover';
import ProjectCard from '../../components/ProjectCard';
import { projetos } from '../../data/projetos';
import { existingTechIcons, withExistingImages } from '../../utils/publicAssets';
import styles from '../../Styles/projetos.module.css';

export async function getStaticPaths() {
  return {
    paths: projetos.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const projeto = projetos.find((p) => p.slug === params.slug);
  const porSlug = (slug) => projetos.find((p) => p.slug === slug);
  const pai = projeto.parteDe ? porSlug(projeto.parteDe) : null;

  return {
    props: {
      projeto: withExistingImages(projeto),
      relacionados: (projeto.relacionados || []).map((slug) => withExistingImages(porSlug(slug))),
      parteDe: pai ? { slug: pai.slug, title: pai.title } : null,
      icons: existingTechIcons(),
    },
  };
}

function Lightbox({ screenshots, index, title, onClose, onChange }) {
  const total = screenshots.length;
  const prev = useCallback(() => onChange((index - 1 + total) % total), [index, total, onChange]);
  const next = useCallback(() => onChange((index + 1) % total), [index, total, onChange]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, prev, next]);

  return (
    <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={`Telas de ${title}`} onClick={onClose}>
      <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
        <button type="button" className={styles.lightboxClose} onClick={onClose} aria-label="Fechar" autoFocus>
          <X size={22} aria-hidden="true" />
        </button>
        <div className={styles.lightboxImage}>
          <Image
            src={screenshots[index]}
            alt={`${title}, tela ${index + 1} de ${total}`}
            fill
            sizes="90vw"
            quality={90}
            style={{ objectFit: 'contain' }}
          />
        </div>
        {total > 1 && (
          <div className={styles.lightboxNav}>
            <button type="button" className={styles.navButton} onClick={prev} aria-label="Tela anterior">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <span className={styles.counter}>
              {index + 1} / {total}
            </span>
            <button type="button" className={styles.navButton} onClick={next} aria-label="Próxima tela">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Projeto({ projeto, relacionados, parteDe, icons }) {
  const [screenshotIndex, setScreenshotIndex] = useState(null);
  const closeLightbox = useCallback(() => setScreenshotIndex(null), []);

  return (
    <>
      <Seo title={projeto.title} description={projeto.description} />

      <article className={`container ${styles.detail}`}>
        <Link href="/projetos" className={styles.back}>
          <ArrowLeft size={16} aria-hidden="true" /> Todos os projetos
        </Link>

        <header className={styles.detailHeader}>
          {parteDe && (
            <Link href={`/projetos/${parteDe.slug}`} className={styles.parent}>
              <Layers size={15} aria-hidden="true" /> Parte do {parteDe.title}
            </Link>
          )}
          <h1>{projeto.title}</h1>
          <p className={styles.detailLead}>{projeto.description}</p>
          <div className={styles.detailActions}>
            {projeto.githubUrl && (
              <a href={projeto.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <FaGithub size={18} aria-hidden="true" /> Ver código
              </a>
            )}
            {projeto.demoUrl && (
              <a href={projeto.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <ExternalLink size={18} aria-hidden="true" /> Ver online
              </a>
            )}
            {!projeto.githubUrl && (
              <span className={styles.privateNote}>
                <Lock size={15} aria-hidden="true" /> Código em repositório privado
              </span>
            )}
          </div>
        </header>

        {/* Sem imagem real, a capa substituta seria só um bloco vazio grande: melhor omitir */}
        {projeto.imageSrc && (
          <div className={styles.detailCover}>
            <Cover
              src={projeto.imageSrc}
              alt={`Prévia do projeto ${projeto.title}`}
              tipo={projeto.tipo}
              sizes="(max-width: 1160px) 100vw, 1100px"
              priority
            />
          </div>
        )}

        {projeto.dadosAnonimizados && (
          <aside className={styles.dataNotice} aria-labelledby="aviso-dados">
            <ShieldCheck size={22} aria-hidden="true" className={styles.dataNoticeIcon} />
            <div>
              <h2 id="aviso-dados" className={styles.dataNoticeTitle}>Dados anonimizados</h2>
              <p>
                As telas foram capturadas de uma cópia do sistema com uma base de dados fictícia: nomes,
                CNPJs, usuários e números de contato são inventados, e logotipos e nomes institucionais foram substituídos ou borrados.
                Nenhum dado pessoal real é exibido, em conformidade com a Lei Geral de Proteção de Dados
                (LGPD, Lei nº 13.709/2018).
              </p>
            </div>
          </aside>
        )}

        <div className={styles.detailBody}>
          <section className={styles.detailMain} aria-labelledby="sobre-projeto">
            <h2 id="sobre-projeto" className={styles.detailSectionTitle}>Sobre o projeto</h2>
            <p className={styles.longText}>{projeto.longDescription || projeto.description}</p>

            {projeto.features?.length > 0 && (
              <>
                <h2 className={styles.detailSectionTitle}>Funcionalidades</h2>
                <ul className={styles.featureList}>
                  {projeto.features.map((feature) => (
                    <li key={feature}>
                      <Check size={18} aria-hidden="true" className={styles.featureIcon} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <aside className={styles.detailAside} aria-labelledby="tecnologias">
            <h2 id="tecnologias" className={styles.detailSectionTitle}>Tecnologias</h2>
            <ul className={styles.techList}>
              {projeto.technologies.map((tech) => (
                <li key={tech} className={styles.techItem}>
                  {icons[tech] ? (
                    <Image src={icons[tech]} alt="" width={24} height={24} />
                  ) : (
                    <span className={styles.techInitial} aria-hidden="true">{tech[0]}</span>
                  )}
                  {tech}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        {relacionados.length > 0 && (
          <section className={styles.gallerySection} aria-labelledby="integrados">
            <h2 id="integrados" className={styles.detailSectionTitle}>Sistemas integrados</h2>
            <div className={styles.relatedGrid}>
              {relacionados.map((rel) => (
                <ProjectCard key={rel.slug} projeto={rel} />
              ))}
            </div>
          </section>
        )}

        {projeto.screenshots?.length > 0 && (
          <section className={styles.gallerySection} aria-labelledby="telas">
            <h2 id="telas" className={styles.detailSectionTitle}>Telas</h2>
            <div className={styles.gallery}>
              {projeto.screenshots.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  className={styles.galleryItem}
                  onClick={() => setScreenshotIndex(index)}
                  aria-label={`Ampliar tela ${index + 1}`}
                >
                  <Image src={src} alt="" fill sizes="(max-width: 768px) 100vw, 360px" style={{ objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </section>
        )}
      </article>

      {screenshotIndex !== null && (
        <Lightbox
          screenshots={projeto.screenshots}
          index={screenshotIndex}
          title={projeto.title}
          onClose={closeLightbox}
          onChange={setScreenshotIndex}
        />
      )}
    </>
  );
}
