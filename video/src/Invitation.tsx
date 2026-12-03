import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {COLORS, CUTS, DISSOLVE, DURATION_SEC, FPS, MUSIC, SHOTS, TEXT} from './config';
import {ease, easeOut, envelope} from './anim';
import {loadFonts} from './fonts';
import {BlurredPhoto, Photo} from './Photo';
import {Bokeh, Dust, Grain, LightLeaks, Shade} from './Atmosphere';
import {Line, Reveal, Rule} from './Title';

loadFonts();

/** Opacity of a scene that dissolves in around `cutIn` and out around `cutOut`. */
const sceneOpacity = (t: number, cutIn: number | null, cutOut: number | null) => {
  const inn = cutIn === null ? 1 : ease((t - (cutIn - DISSOLVE)) / (2 * DISSOLVE));
  const out = cutOut === null ? 1 : 1 - ease((t - (cutOut - DISSOLVE)) / (2 * DISSOLVE));
  return inn * out;
};

const rise = (t: number, start: number, px = 30, dur = 1.4) => (1 - easeOut((t - start) / dur)) * px;

export const Invitation: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  const intro = sceneOpacity(t, null, CUTS.introToFull);
  const full = sceneOpacity(t, CUTS.introToFull, CUTS.fullToFaces);
  const faces = sceneOpacity(t, CUTS.fullToFaces, CUTS.facesToHands);
  const hands = sceneOpacity(t, CUTS.facesToHands, null);

  const bottomShade = t < 4 || t >= 16.3 ? 0 : 0.85;
  const dim = 0.6 * ease((t - 16) / 1.2);
  const fadeBlack = 1 - ease(t / 0.8) * (1 - ease((t - (DURATION_SEC - 1)) / 1));

  return (
    <AbsoluteFill style={{background: 'black'}}>
      <Audio
        src={staticFile(MUSIC)}
        volume={(f) => {
          const s = f / FPS;
          return ease(s / 0.6) * (1 - ease((s - (DURATION_SEC - 1.8)) / 1.8));
        }}
      />

      {/* pictures */}
      {intro > 0 && <BlurredPhoto opacity={intro} />}
      {full > 0 && <Photo shot={SHOTS.full} t={t} opacity={full} />}
      {faces > 0 && <Photo shot={SHOTS.faces} t={t} opacity={faces} />}
      {hands > 0 && <Photo shot={SHOTS.hands} t={t} opacity={hands} />}

      <Shade bottom={bottomShade} dim={dim} />

      {/* atmosphere */}
      <Bokeh t={t} strength={t < 4.5 ? 0.9 : 0.55} />
      <Dust t={t} />
      <LightLeaks t={t} />

      {/* titles */}
      <Reveal opacity={envelope(t, 0.6, 4.2, 1.0, 0.7)} rise={rise(t, 0.6)}>
        <Line y={900} font="Cormorant Garamond" size={58} italic>{TEXT.introLine}</Line>
      </Reveal>
      <Reveal opacity={envelope(t, 1.6, 4.2, 1.0, 0.7)} rise={rise(t, 1.6)}>
        <Line y={1010} font="Tiro Tamil" size={46} color={COLORS.gold} weight={400}>{TEXT.introTamil}</Line>
      </Reveal>

      <Reveal opacity={envelope(t, 5.2, 10.3, 1.3, 0.8)} rise={rise(t, 5.2, 40, 2)}>
        <Line y={1420} font="Great Vibes" size={190} color={COLORS.gold} weight={400}>{TEXT.groom}</Line>
        <Line y={1565} font="Great Vibes" size={120} weight={400}>&amp;</Line>
        <Line y={1700} font="Great Vibes" size={190} color={COLORS.gold} weight={400}>{TEXT.bride}</Line>
      </Reveal>

      <Reveal opacity={envelope(t, 11.0, 16.1, 1.0, 0.7) * (1 - ease((t - 12.6) / 0.6))} rise={rise(t, 11.0)}>
        <Line y={1290} font="Cinzel" size={40} color={COLORS.gold} tracking={14}>{TEXT.event}</Line>
        <Line y={1370} font="Cormorant Garamond" size={46} italic>{TEXT.inviteLine}</Line>
      </Reveal>
      <Reveal opacity={envelope(t, 12.9, 16.1, 1.0, 0.7)} rise={rise(t, 12.9)}>
        <Line y={1470} font="Cinzel" size={30} tracking={10}>{TEXT.day}</Line>
        <Line y={1600} font="Cormorant Garamond" size={220} color={COLORS.gold} weight={400}>{TEXT.date}</Line>
        <Line y={1735} font="Cinzel" size={30} tracking={10}>{TEXT.monthYear}</Line>
        <Line y={1805} font="Cormorant Garamond" size={46} color={COLORS.gold} italic>{TEXT.time}</Line>
      </Reveal>

      <Reveal opacity={envelope(t, 17.0, 22.0, 1.0, 1.4)} rise={rise(t, 17.0)}>
        <Line y={640} font="Cinzel" size={30} color={COLORS.gold} tracking={12}>{TEXT.venueLabel}</Line>
        <Line y={760} font="Great Vibes" size={120} weight={400}>{TEXT.venue}</Line>
        <Line y={885} font="Cormorant Garamond" size={60} color={COLORS.gold}>{TEXT.city}</Line>
      </Reveal>
      <Rule y={960} half={170} opacity={envelope(t, 17.0, 22.0, 1.0, 1.4) * ease((t - 17.6) / 1.0)} />
      <Reveal opacity={envelope(t, 18.6, 22.0, 1.0, 1.4)} rise={rise(t, 18.6)}>
        <Line y={1120} font="Cormorant Garamond" size={58} italic>{TEXT.closing}</Line>
        <Line y={1230} font="Cinzel" size={40} color={COLORS.gold} tracking={18}>{TEXT.monogram}</Line>
      </Reveal>

      <Grain frame={frame} />
      <AbsoluteFill style={{background: 'black', opacity: fadeBlack}} />
    </AbsoluteFill>
  );
};
