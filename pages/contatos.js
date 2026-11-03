import { MapPin, Phone } from 'lucide-react';
import Seo from '../components/Seo';
import ContactLinks from '../components/ContactLinks';
import { perfil } from '../data/perfil';
import styles from '../Styles/contatos.module.css';

export default function Contatos() {
  return (
    <>
      <Seo title="Contato" description={`Entre em contato com ${perfil.nome} por e-mail, WhatsApp, Telegram ou LinkedIn.`} />

      <div className="container">
        <header className="page-header">
          <span className="eyebrow">Contato</span>
          <h1>Vamos conversar</h1>
          <p>
            Interessado em trabalhar comigo, tem um projeto em mente ou só quer dizer olá? Fique à vontade para entrar
            em contato pelo canal que preferir.
          </p>
        </header>

        <div className={styles.layout}>
          <div className={styles.card}>
            <ContactLinks />
          </div>

          <dl className={styles.info}>
            <div>
              <dt>
                <Phone size={16} aria-hidden="true" /> Telefone
              </dt>
              <dd>{perfil.telefone}</dd>
            </div>
            <div>
              <dt>
                <MapPin size={16} aria-hidden="true" /> Localização
              </dt>
              <dd>{perfil.local}</dd>
            </div>
          </dl>
        </div>
      </div>
    </>
  );
}
