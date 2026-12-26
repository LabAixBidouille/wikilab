import MDXComponents from '@theme-original/MDXComponents';
import PdfLink from '@site/src/components/PdfLink';
import EssayerMicroPython from '@site/src/components/EssayerMicroPython';
import Blocs from '@site/src/components/Blocs';
import Bloc from '@site/src/components/Bloc';
import EcouteurRadio from '@site/src/components/EcouteurRadio';
import VideoYouTube from '@site/src/components/VideoYouTube';

// Rend <PdfLink>, <Blocs>, <Bloc> (un bloc seul de l'éditeur, en ligne), <EcouteurRadio>, <VideoYouTube> et <EssayerMicroPython> (inséré par remark-micropython-run) disponibles dans toutes les fiches MDX sans import explicite.
export default {
  ...MDXComponents,
  PdfLink,
  EssayerMicroPython,
  Blocs,
  Bloc,
  EcouteurRadio,
  VideoYouTube,
};
