import MDXComponents from '@theme-original/MDXComponents';
import PdfLink from '@site/src/components/PdfLink';
import EssayerMicroPython from '@steamicc/docusaurus-steami/essayer-micropython';
import Blocs from '@steamicc/docusaurus-steami/blocs';
import Bloc from '@steamicc/docusaurus-steami/bloc';
import EcouteurRadio from '@steamicc/docusaurus-steami/ecouteur-radio';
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
