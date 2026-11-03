import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import Layout from '../components/Layout';
import '../Styles/globals.css';

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${sans.variable} ${mono.variable}`} style={{ fontFamily: 'var(--font-sans)' }}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </div>
  );
}
