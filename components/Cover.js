import Image from 'next/image';
import {
  Award,
  FileSpreadsheet,
  Globe,
  Landmark,
  Mail,
  MessageSquare,
  Monitor,
  Server,
  Smartphone,
  Sparkles,
  Tv,
} from 'lucide-react';
import styles from '../Styles/cover.module.css';

const iconByType = {
  web: Globe,
  mobile: Smartphone,
  desktop: Landmark,
  chatbot: MessageSquare,
  tv: Tv,
  email: Mail,
  ia: Sparkles,
  automacao: FileSpreadsheet,
  api: Server,
  certificado: Award,
};

// Imagem de capa com fallback: quando não há imagem, mostra um ícone sobre fundo pontilhado
export default function Cover({ src, alt, tipo, sizes = '(max-width: 768px) 100vw, 400px', fit = 'cover', priority = false }) {
  if (src) {
    return (
      <div className={styles.cover}>
        <Image src={src} alt={alt} fill sizes={sizes} className={styles.image} style={{ objectFit: fit }} priority={priority} />
      </div>
    );
  }

  const Icon = iconByType[tipo] || Monitor;
  return (
    <div className={`${styles.cover} ${styles.placeholder}`}>
      <span className={styles.iconBox}>
        <Icon size={32} strokeWidth={1.75} aria-hidden="true" />
      </span>
    </div>
  );
}
