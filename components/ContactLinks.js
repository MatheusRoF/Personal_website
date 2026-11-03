import { useState } from 'react';
import { Check, Copy, Mail, MessageCircle, Send } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { contatos, perfil } from '../data/perfil';
import styles from '../Styles/contactLinks.module.css';

const canais = [
  { href: contatos.whatsapp, label: 'WhatsApp', Icon: MessageCircle },
  { href: contatos.telegram, label: 'Telegram', Icon: Send },
  { href: contatos.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
  { href: contatos.github, label: 'GitHub', Icon: FaGithub },
];

export function SocialIcons() {
  const links = [
    { href: contatos.github, label: 'GitHub', Icon: FaGithub },
    { href: contatos.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
    { href: contatos.email, label: 'E-mail', Icon: Mail },
  ];

  return (
    <div className={styles.socials}>
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className={styles.socialIcon}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          <Icon size={20} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export default function ContactLinks() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(perfil.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = contatos.email;
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.emailRow}>
        <Mail size={18} aria-hidden="true" className={styles.emailIcon} />
        <a href={contatos.email} className={styles.email}>
          {perfil.email}
        </a>
        <button type="button" className="btn btn-primary" onClick={copyEmail} aria-live="polite">
          {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          {copied ? 'Copiado' : 'Copiar'}
        </button>
      </div>

      <div className={styles.grid}>
        {canais.map(({ href, label, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={styles.channel}>
            <Icon size={18} aria-hidden="true" />
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}
