import {Composition} from 'remotion';
import {Invitation} from './Invitation';
import {DURATION_IN_FRAMES, FPS, HEIGHT, WIDTH} from './config';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Invitation"
    component={Invitation}
    durationInFrames={DURATION_IN_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
