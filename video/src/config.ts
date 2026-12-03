// ---------------------------------------------------------------
// Edit the words, photo, music and timing here. Times are in seconds.
// ---------------------------------------------------------------
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION_SEC = 22;
export const DURATION_IN_FRAMES = Math.round(DURATION_SEC * FPS);

export const PHOTO = {file: 'couple.jpeg', width: 1024, height: 1536};
export const MUSIC = 'music.mp3';

export const TEXT = {
  opening: 'Every love story is beautiful…',
  openingTamil: 'திருமண வரவேற்பு',
  ours: '…but ours is our favourite',
  twoHearts: 'Two hearts',
  onePromise: 'one promise, forever',
  event: 'WEDDING RECEPTION',
  groom: 'Prasanth',
  bride: 'Hajira',
  day: 'SUNDAY',
  date: '13',
  monthYear: 'DECEMBER  2026',
  time: '6:00 PM onwards',
  venueLabel: 'THE VENUE',
  venue: 'Vinayaga Mahal',
  city: 'Thanjavur',
  closing: 'Your presence makes it special',
};

// Camera moves over the photo: cx/cy are points in the photo's own pixels
// (PHOTO.width x PHOTO.height); zoom 1 = photo fills the frame height.
export type Cam = {cx: number; cy: number; zoom: number};
export type ShotMove = {start: Cam; end: Cam};

export const SHOTS = {
  groom: {start: {cx: 380, cy: 340, zoom: 2.45}, end: {cx: 395, cy: 335, zoom: 2.65}},
  bride: {start: {cx: 705, cy: 440, zoom: 2.7}, end: {cx: 690, cy: 430, zoom: 2.5}},
  ring: {start: {cx: 455, cy: 650, zoom: 2.8}, end: {cx: 480, cy: 640, zoom: 3.05}},
  portrait: {start: {cx: 512, cy: 800, zoom: 1.0}, end: {cx: 512, cy: 700, zoom: 1.12}},
  // mehendi hands with the lotus garland, behind the date card
  hands: {start: {cx: 610, cy: 1170, zoom: 2.1}, end: {cx: 590, cy: 1140, zoom: 1.95}},
  // final shot: both faces — the video ends here
  faces: {start: {cx: 527, cy: 620, zoom: 1.34}, end: {cx: 527, cy: 590, zoom: 1.46}},
} satisfies Record<string, ShotMove>;

// Scene changes, cut on the music (≈89 BPM, the beat drops at 7.15 s).
// Each value is the centre of the transition into the next scene.
export const CUTS = [4.0, 7.15, 9.84, 12.53, 15.22, 17.91];

export const COLORS = {
  gold: 'rgb(236,205,150)',
  goldDeep: 'rgb(214,170,104)',
  cream: 'rgb(250,240,225)',
  rose: 'rgb(255,170,170)',
};
