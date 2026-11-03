import styles from '../Styles/timeline.module.css';

// items: [{ key, periodo, titulo, subtitulo, texto, atual, children }]
export default function Timeline({ items, size = 'md' }) {
  return (
    <ol className={`${styles.timeline} ${size === 'lg' ? styles.large : ''}`}>
      {items.map((item) => (
        <li key={item.key} className={styles.item}>
          <div className={styles.rail} aria-hidden="true">
            <span className={`${styles.dot} ${item.atual ? styles.dotActive : ''}`} />
            <span className={styles.line} />
          </div>
          <div className={styles.content}>
            <span className={styles.periodo}>{item.periodo}</span>
            <h3 className={styles.titulo}>{item.titulo}</h3>
            {item.subtitulo && <p className={styles.subtitulo}>{item.subtitulo}</p>}
            {item.texto && <p className={styles.texto}>{item.texto}</p>}
            {item.children}
          </div>
        </li>
      ))}
    </ol>
  );
}
