import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download, Loader2 } from 'lucide-react';
import Seo from '../components/Seo';
import ProjectCard from '../components/ProjectCard';
import Timeline from '../components/Timeline';
import ContactLinks, { SocialIcons } from '../components/ContactLinks';
import { perfil, stackPrincipal, formacao } from '../data/perfil';
import { projetos } from '../data/projetos';
import { experiencias } from '../data/experiencias';
import { withExistingImages } from '../utils/publicAssets';
import { generatePdf } from '../utils/generatePdf';
import styles from '../Styles/index.module.css';

const DESTAQUES = ['morar-em-jampa', 'painel-processos', 'woofy'];

export async function getStaticProps() {
  return {
    props: {
      destaques: DESTAQUES.map((slug) => withExistingImages(projetos.find((p) => p.slug === slug))),
    },
  };
}

export default function Home({ destaques }) {
  const [gerandoPdf, setGerandoPdf] = useState(false);

  const handleDownloadPdf = async () => {
    setGerandoPdf(true);
    const success = await generatePdf(document.getElementById('conteudo'), 'curriculo-matheus');
    setGerandoPdf(false);
    if (!success) {
      alert('Ocorreu um erro ao gerar o PDF. Por favor, tente novamente.');
    }
  };

  const [ultimaFormacao] = formacao.slice(-1);
  const trajetoria = [
    ...experiencias.slice(0, 2).map((exp, index) => ({
      key: exp.id,
      periodo: exp.periodo,
      titulo: exp.titulo,
      subtitulo: exp.empresa,
      texto: exp.resumo,
      atual: index === 0,
    })),
    {
      key: 'formacao',
      periodo: ultimaFormacao.periodo,
      titulo: ultimaFormacao.curso,
      subtitulo: `${ultimaFormacao.instituicao} · Pós em Engenharia de Software em andamento`,
    },
  ];

  return (
    <>
      <Seo />

      {/* Hero */}
      <section className={`container ${styles.hero}`}>
        <div className={styles.heroText}>
          <span className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true" />
            Disponível para novos projetos
          </span>
          <h1 className={styles.heroTitle}>
            Olá, eu sou o Matheus.
            <span className={styles.heroTitleMuted}>{perfil.titulo}.</span>
          </h1>
          <p className={styles.heroLead}>{perfil.resumo}</p>
          <div className={styles.heroActions}>
            <Link href="/projetos" className="btn btn-primary">
              Ver projetos <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <button type="button" className="btn btn-secondary" onClick={handleDownloadPdf} disabled={gerandoPdf}>
              {gerandoPdf ? (
                <Loader2 size={18} className={styles.spin} aria-hidden="true" />
              ) : (
                <Download size={18} aria-hidden="true" />
              )}
              {gerandoPdf ? 'Gerando…' : 'Baixar currículo'}
            </button>
          </div>
          <SocialIcons />
        </div>

        <div className={styles.heroPhoto}>
          <div className={styles.photoFrame}>
            <Image
              src="/profile.jpg"
              alt={`Foto de ${perfil.nome}`}
              fill
              sizes="(max-width: 768px) 240px, 340px"
              className={styles.photo}
              priority
            />
          </div>
          <div className={styles.photoTag}>
            <span className={styles.photoTagLabel}>{perfil.local}</span>
            <span className={styles.photoTagValue}>Web · IA · Automação</span>
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className={styles.stackBand} aria-labelledby="stack-titulo">
        <div className={`container ${styles.stackInner}`}>
          <h2 id="stack-titulo" className={styles.stackLabel}>Stack principal</h2>
          <ul className={styles.stackList}>
            {stackPrincipal.map((tech) => (
              <li key={tech} className={styles.stackItem}>{tech}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Projetos */}
      <section className={`container ${styles.section}`} aria-labelledby="projetos-titulo">
        <div className={styles.sectionHead}>
          <div className={styles.sectionTitleGroup}>
            <span className="eyebrow">01 — Projetos</span>
            <h2 id="projetos-titulo" className={styles.sectionTitle}>Projetos em destaque</h2>
          </div>
          <Link href="/projetos" className="link-arrow">
            Ver todos <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.projectGrid}>
          {destaques.map((projeto) => (
            <ProjectCard key={projeto.id} projeto={projeto} />
          ))}
        </div>
      </section>

      {/* Experiência */}
      <section className={`container ${styles.section} ${styles.experience}`} aria-labelledby="exp-titulo">
        <div className={styles.experienceIntro}>
          <span className="eyebrow">02 — Experiência</span>
          <h2 id="exp-titulo" className={styles.sectionTitle}>Onde já trabalhei</h2>
          <p className={styles.sectionText}>
            Dos sistemas internos à logística em uma das maiores cimenteiras do país: experiência resolvendo problemas reais
            com software, dados e automação.
          </p>
          <Link href="/experiencias" className="link-arrow">
            Ver trajetória completa <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.experienceList}>
          <Timeline items={trajetoria} />
        </div>
      </section>

      {/* Contato */}
      <section className={`container ${styles.contactSection}`} aria-labelledby="contato-titulo">
        <div className={styles.contactCard}>
          <div className={styles.contactText}>
            <span className="eyebrow">03 — Contato</span>
            <h2 id="contato-titulo" className={styles.sectionTitle}>
              Tem um projeto em mente? Vamos conversar.
            </h2>
            <p className={styles.sectionText}>
              Prefere mensagem? Me chame no WhatsApp ou no Telegram.
            </p>
          </div>
          <div className={styles.contactLinks}>
            <ContactLinks />
          </div>
        </div>
      </section>
    </>
  );
}
