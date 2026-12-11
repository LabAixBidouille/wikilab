import MDXComponents from '@theme-original/MDXComponents';
import PdfLink from '@site/src/components/PdfLink';
import EssayerMicroPython from '@site/src/components/EssayerMicroPython';
import Blocs from '@site/src/components/Blocs';

// Rend <PdfLink>, <Blocs> et <EssayerMicroPython> (inséré par remark-micropython-run) disponibles dans toutes les fiches MDX sans import explicite.
export default {
  ...MDXComponents,
  PdfLink,
  EssayerMicroPython,
  Blocs,
};
