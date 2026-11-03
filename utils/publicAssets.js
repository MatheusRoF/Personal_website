// Usado apenas em getStaticProps (roda no build, no servidor)
import fs from 'fs';
import path from 'path';
import techIcons from '../components/techIcons';

export function existsInPublic(src) {
  if (!src) return false;
  return fs.existsSync(path.join(process.cwd(), 'public', src));
}

// Remove referências a imagens que não existem em /public,
// para a interface mostrar uma capa substituta em vez de imagem quebrada
export function withExistingImages(item) {
  const result = { ...item, imageSrc: existsInPublic(item.imageSrc) ? item.imageSrc : null };
  if (item.screenshots) {
    result.screenshots = item.screenshots.filter(existsInPublic);
  }
  return result;
}

export function existingTechIcons() {
  return Object.fromEntries(
    Object.entries(techIcons)
      .filter(([, icon]) => existsInPublic(icon.src))
      .map(([name, icon]) => [name, icon.src]),
  );
}
