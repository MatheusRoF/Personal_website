import Head from 'next/head';
import { perfil } from '../data/perfil';

export default function Seo({ title, description = perfil.resumo }) {
  const fullTitle = title ? `${title} · ${perfil.nome}` : `${perfil.nome} · ${perfil.titulo}`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content="/profile.jpg" />
      <meta property="og:locale" content="pt_BR" />
    </Head>
  );
}
