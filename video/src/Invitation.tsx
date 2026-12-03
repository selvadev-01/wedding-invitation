import {AbsoluteFill, Audio, Easing, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import type {TransitionPresentation} from '@remotion/transitions';
import {LightLeak} from '@remotion/light-leaks';
import {COLORS, CUTS, DURATION_IN_FRAMES, DURATION_SEC, FPS, MUSIC, SHOTS, TEXT, type ShotMove} from './config';
import {ease, envelope} from './anim';
import {loadFonts} from './fonts';
import {BlurredPhoto, Photo} from './Photo';
import {AmbientGlow, AnamorphicFlare, Bokeh, Dust, Grain, HeartBokeh, Petals, Shade} from './Atmosphere';
import {GlassCard, Line, Rule, ScriptReveal, WordReveal} from './Title';
import {bloom, dreamyDissolve, heartIris, rackFocus, whipPan, zoomThrough} from './transitions';

loadFonts();

// ------------------------------------------------------------------
// Edit plan (scene → transition into the next one), cut on the music
// ------------------------------------------------------------------
//  1 Prologue   heart bokeh + "Every love story…"      ─ heart iris ─▶
//  2 Groom      close-up, he smiles at her              ─ whip pan (beat drop) ─▶
//  3 Bride      close-up, "Two hearts"                  ─ rack focus ─▶
//  4 Ring       his hand on her shoulder                ─ zoom-through ─▶
//  5 Portrait   names written in gold, petals begin     ─ bloom ─▶
//  6 Hands      mehendi hands, date on a glass card                    ─ dreamy dissolve ─▶
//  7 Faces      venue + closing line — video ends on the couple's faces
type Trans = {make: () => TransitionPresentation<Record<string, never>>; frames: number};
const TRANSITIONS: Trans[] = [
  {make: heartIris, frames: 40},
  {make: whipPan, frames: 14},
  {make: rackFocus, frames: 24},
  {make: zoomThrough, frames: 22},
  {make: bloom, frames: 26},
  {make: dreamyDissolve, frames: 34},
];

// scene start/length in frames so that each transition is centred on its cut
const SCENES = (() => {
  const out: {from: number; len: number}[] = [];
  let from = 0;
  CUTS.forEach((c, i) => {
    const half = TRANSITIONS[i].frames / 2;
    const end = Math.round(c * FPS + half);
    out.push({from, len: end - from});
    from = end - TRANSITIONS[i].frames;
  });
  out.push({from, len: DURATION_IN_FRAMES - from});
  return out;
})();

type SceneProps = {from: number; len: number; frame: number};
const tOf = (s: SceneProps) => (s.from + s.frame) / FPS;
const prog = (s: SceneProps) => s.frame / s.len;

const Shot: React.FC<{s: SceneProps; move: ShotMove; seed: string; shade?: number; dim?: number; children?: React.ReactNode}> = ({
  s, move, seed, shade = 0.85, dim = 0, children,
}) => (
  <AbsoluteFill>
    <Photo move={move} progress={prog(s)} t={tOf(s)} seed={seed} />
    <Shade bottom={shade} dim={dim} />
    {children}
  </AbsoluteFill>
);

// ---------------- scenes ----------------
const Prologue: React.FC<SceneProps> = (s) => {
  const t = tOf(s);
  return (
    <AbsoluteFill>
      <BlurredPhoto />
      <WordReveal text={TEXT.opening} y={880} t={t} at={0.6} font="Cormorant Garamond" size={64} italic />
      <Line y={1000} font="Tiro Tamil" size={46} color={COLORS.gold} weight={400}>
        <span style={{opacity: envelope(t, 1.9, 10, 1, 0.1)}}>{TEXT.openingTamil}</span>
      </Line>
    </AbsoluteFill>
  );
};

const Groom: React.FC<SceneProps> = (s) => {
  const t = tOf(s);
  return (
    <Shot s={s} move={SHOTS.groom} seed="groom" shade={0.9}>
      <WordReveal text={TEXT.ours} y={1640} t={t} at={4.6} font="Cormorant Garamond" size={62} italic />
    </Shot>
  );
};

const Bride: React.FC<SceneProps> = (s) => {
  const t = tOf(s);
  return (
    <Shot s={s} move={SHOTS.bride} seed="bride" shade={0.9}>
      <ScriptReveal text={TEXT.twoHearts} y={1600} size={170} t={t} at={7.55} dur={1.3} />
    </Shot>
  );
};

const Ring: React.FC<SceneProps> = (s) => {
  const t = tOf(s);
  return (
    <Shot s={s} move={SHOTS.ring} seed="ring" shade={0.9}>
      <WordReveal text={TEXT.onePromise} y={1620} t={t} at={10.2} font="Cormorant Garamond" size={66} italic />
    </Shot>
  );
};

const Portrait: React.FC<SceneProps> = (s) => {
  const t = tOf(s);
  return (
    <Shot s={s} move={SHOTS.portrait} seed="portrait" shade={0.9}>
      <WordReveal text={TEXT.event} y={1250} t={t} at={12.85} stagger={0.2} font="Cinzel" size={40} color={COLORS.gold} tracking={14} />
      <ScriptReveal text={TEXT.groom} y={1420} size={190} t={t} at={13.2} dur={1.1} />
      <Line y={1562} font="Great Vibes" size={120} weight={400}>
        <span style={{opacity: ease((t - 13.9) / 0.6)}}>&amp;</span>
      </Line>
      <ScriptReveal text={TEXT.bride} y={1700} size={190} t={t} at={14.0} dur={1.0} />
    </Shot>
  );
};

const DateShot: React.FC<SceneProps> = (s) => {
  const t = tOf(s);
  const card = ease((t - 15.35) / 0.8);
  return (
    <Shot s={s} move={SHOTS.hands} seed="hands" shade={0.75}>
      <GlassCard x={190} y={1270 + (1 - card) * 40} w={700} h={560} opacity={card}>
        <WordReveal text={TEXT.day} y={1345} t={t} at={15.6} font="Cinzel" size={34} tracking={12} />
        <Line y={1490} font="Cormorant Garamond" size={230} color={COLORS.gold} weight={400}>
          <span style={{opacity: ease((t - 15.8) / 0.7), display: 'inline-block', transform: `scale(${1.15 - 0.15 * ease((t - 15.8) / 0.9)})`}}>
            {TEXT.date}
          </span>
        </Line>
        <WordReveal text={TEXT.monthYear} y={1640} t={t} at={16.1} font="Cinzel" size={34} tracking={10} />
        <WordReveal text={TEXT.time} y={1730} t={t} at={16.4} font="Cormorant Garamond" size={50} color={COLORS.gold} italic />
      </GlassCard>
    </Shot>
  );
};

const Faces: React.FC<SceneProps> = (s) => {
  const t = tOf(s);
  return (
    <Shot s={s} move={SHOTS.faces} seed="faces" shade={1}>
      <WordReveal text={TEXT.venueLabel} y={1300} t={t} at={18.2} font="Cinzel" size={30} color={COLORS.gold} tracking={12} />
      <ScriptReveal text={TEXT.venue} y={1410} size={124} t={t} at={18.45} dur={1.1} />
      <WordReveal text={TEXT.city} y={1530} t={t} at={19.1} font="Cormorant Garamond" size={58} color={COLORS.gold} />
      <Rule y={1605} half={170 * ease((t - 19.4) / 0.8)} opacity={ease((t - 19.4) / 0.5)} />
      <WordReveal text={TEXT.closing} y={1690} t={t} at={19.8} stagger={0.12} font="Cormorant Garamond" size={56} italic />
      <WordReveal text={`${TEXT.groom}  ♥  ${TEXT.bride}`} y={1790} t={t} at={20.6} stagger={0.2} font="Cinzel" size={34} color={COLORS.gold} tracking={6} />
    </Shot>
  );
};

const SCENE_COMPONENTS = [Prologue, Groom, Bride, Ring, Portrait, DateShot, Faces];

const SceneHost: React.FC<{idx: number}> = ({idx}) => {
  const frame = useCurrentFrame();
  const C = SCENE_COMPONENTS[idx];
  return <C from={SCENES[idx].from} len={SCENES[idx].len} frame={frame} />;
};

/** Organic light-leak burst (Remotion LightLeak), centred on time `at`. */
const LeakBurst: React.FC<{at: number; dur: number; seed: number; hue?: number; opacity?: number}> = ({at, dur, seed, hue = 0, opacity = 0.85}) => (
  <Sequence from={Math.round((at - dur / 2) * FPS)} durationInFrames={Math.round(dur * FPS)}>
    <AbsoluteFill style={{mixBlendMode: 'screen', opacity}}>
      <LightLeak durationInFrames={Math.round(dur * FPS)} seed={seed} hueShift={hue} />
    </AbsoluteFill>
  </Sequence>
);

export const Invitation: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const timing = (frames: number) => linearTiming({durationInFrames: frames, easing: Easing.inOut(Easing.cubic)});

  return (
    <AbsoluteFill style={{background: 'black'}}>
      <Audio
        src={staticFile(MUSIC)}
        volume={(f) => {
          const s = f / FPS;
          return ease(s / 0.6) * (1 - ease((s - (DURATION_SEC - 2.2)) / 2.2));
        }}
      />

      <TransitionSeries>
        {SCENES.map((sc, i) => [
          <TransitionSeries.Sequence key={`s${i}`} durationInFrames={sc.len}>
            <SceneHost idx={i} />
          </TransitionSeries.Sequence>,
          i < TRANSITIONS.length ? (
            <TransitionSeries.Transition key={`t${i}`} presentation={TRANSITIONS[i].make()} timing={timing(TRANSITIONS[i].frames)} />
          ) : null,
        ])}
      </TransitionSeries>

      {/* atmosphere */}
      <Bokeh t={t} strength={t < 4 ? 0.8 : 0.45} />
      <HeartBokeh t={t} strength={0.9 * (1 - ease((t - 3.6) / 0.8)) + 0.45 * ease((t - 19.2) / 1.5)} />
      <Petals t={t} strength={ease((t - 12.3) / 1.2) * (1 - 0.35 * ease((t - 18) / 1.5))} />
      <Dust t={t} />
      <AmbientGlow t={t} />

      {/* light on the cuts */}
      <LeakBurst at={4.0} dur={1.6} seed={2} opacity={0.35} />
      <LeakBurst at={7.15} dur={1.3} seed={5} opacity={0.6} />
      <AnamorphicFlare t={t} at={7.1} y={720} />
      <LeakBurst at={12.53} dur={1.4} seed={9} opacity={0.45} />
      <LeakBurst at={17.91} dur={1.8} seed={13} opacity={0.4} />

      <Grain frame={frame} />
      {/* fade in from black only — the video ends on the couple, not on black */}
      <AbsoluteFill style={{background: 'black', opacity: 1 - ease(t / 0.8)}} />
    </AbsoluteFill>
  );
};
