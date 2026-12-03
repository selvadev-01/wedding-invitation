import {continueRender, delayRender, staticFile} from 'remotion';

const FONTS: [string, string, string][] = [
  ['Great Vibes', 'fonts/GreatVibes-Regular.ttf', 'normal'],
  ['Cormorant Garamond', 'fonts/CormorantGaramond-VF.ttf', 'normal'],
  ['Cormorant Garamond', 'fonts/CormorantGaramond-Italic-VF.ttf', 'italic'],
  ['Cinzel', 'fonts/Cinzel-VF.ttf', 'normal'],
  ['Tiro Tamil', 'fonts/TiroTamil.ttf', 'normal'],
];

let loaded = false;
export const loadFonts = () => {
  if (loaded) return;
  loaded = true;
  const handle = delayRender('Loading fonts');
  Promise.all(
    FONTS.map(([family, file, style]) => {
      const face = new FontFace(family, `url(${staticFile(file)})`, {style, weight: '300 900'});
      (document.fonts as unknown as Set<FontFace>).add(face);
      return face.load();
    }),
  )
    .then(() => continueRender(handle))
    .catch((err) => {
      console.error(err);
      continueRender(handle);
    });
};
