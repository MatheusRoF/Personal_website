import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, GraduationCap, Target, Wrench } from 'lucide-react';
import Seo from '../components/Seo';
import Timeline from '../components/Timeline';
import { formacao, habilidades, perfil } from '../data/perfil';
import styles from '../Styles/sobre-mim.module.css';

export default function SobreMim() {
  return (
    <>
      <Seo title="Sobre mim" />

      <div className="container">
        <header className={`page-header ${styles.header}`}>
          <div className={styles.photo}>
            <Image src="/profile.jpg" alt={`Foto de ${perfil.nome}`} fill sizes="120px" style={{ objectFit: 'cover' }} />
          </div>
          <span className="eyebrow">Sobre mim</span>
          <h1>{perfil.nome}</h1>
          <p>
            Sou apaixonado por tecnologia, inovação e programação, com foco na criação de soluções eficientes e
            acessíveis. Sou formado em Análise e Desenvolvimento de Sistemas pelo CEUB (2023) e atualmente curso
            pós-graduação em Engenharia de Software.
          </p>
        </header>

        <div className={styles.grid}>
          <section className={styles.card} aria-labelledby="perfil">
            <h2 id="perfil" className={styles.cardTitle}>
              <Target size={20} aria-hidden="true" /> Perfil e objetivo
            </h2>
            <p>
              Minha formação consolidou conhecimentos em lógica de programação, estrutura de dados e metodologias ágeis.
              Desenvolvi habilidades práticas em Python, Java e JavaScript, aplicando-as em projetos que unem
              eficiência, escalabilidade e boas práticas de desenvolvimento.
            </p>
            <p>
              Meu objetivo é construir uma carreira sólida em tecnologia, em constante aprendizado, contribuindo com
              soluções modernas e escaláveis que tenham impacto positivo nos negócios e na sociedade.
            </p>
          </section>

          <section className={styles.card} aria-labelledby="habilidades">
            <h2 id="habilidades" className={styles.cardTitle}>
              <Wrench size={20} aria-hidden="true" /> Habilidades
            </h2>
            <dl className={styles.skills}>
              {habilidades.map(({ grupo, itens }) => (
                <div key={grupo} className={styles.skillRow}>
                  <dt>{grupo}</dt>
                  <dd>
                    {itens.map((item) => (
                      <span key={item} className="chip">{item}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <section className={styles.education} aria-labelledby="formacao">
          <h2 id="formacao" className={styles.sectionTitle}>
            <GraduationCap size={24} aria-hidden="true" /> Formação acadêmica
          </h2>
          <Timeline
            items={formacao.map((f, index) => ({
              key: f.curso,
              periodo: f.periodo,
              titulo: f.curso,
              subtitulo: f.instituicao,
              texto: f.descricao,
              atual: index === 0,
            }))}
          />
        </section>

        <div className={styles.cta}>
          <Link href="/projetos" className="btn btn-primary">
            Ver meus projetos <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/contatos" className="btn btn-secondary">
            Entrar em contato
          </Link>
        </div>
      </div>
    </>
  );
}
