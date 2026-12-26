import { type ReactNode } from 'react';
import styles from './styles.module.css';

type VideoYouTubeProps = {
  // Identifiant de la vidéo : ce qui suit `v=` dans son adresse.
  id: string;
  titre: string;
  // Début de la lecture, en secondes.
  debut?: number;
};

// Image cliquable qui ouvre la vidéo sur YouTube, dans un nouvel onglet.
// Ne pas revenir à un cadre <iframe> : une page isolée (en-tête Cross-Origin-Embedder-Policy,
// demandé par la carte simulée des fiches STeaMi) n'affiche pas les cadres de YouTube.
export default function VideoYouTube({ id, titre, debut }: VideoYouTubeProps): ReactNode {
  const suite = debut ? `&t=${debut}s` : '';
  return (
    <a
      className={styles.video}
      href={`https://www.youtube.com/watch?v=${id}${suite}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Voir la vidéo « ${titre} » sur YouTube (nouvel onglet)`}
    >
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
      <span className={styles.legende} aria-hidden="true">
        <svg className={styles.lecture} viewBox="0 0 10 10">
          <path d="M1 0.5 9.5 5 1 9.5z" fill="currentColor" />
        </svg>
        Voir sur YouTube
      </span>
    </a>
  );
}
