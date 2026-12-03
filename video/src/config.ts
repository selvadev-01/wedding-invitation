// ---------------------------------------------------------------
// Edit the words, photo and music here. Times are in seconds.
// ---------------------------------------------------------------
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION_SEC = 22;
export const DURATION_IN_FRAMES = Math.round(DURATION_SEC * FPS);

export const PHOTO = {file: 'couple.jpeg', width: 1024, height: 1536};
export const MUSIC = 'music.mp3';

export const TEXT = {
  introLine: 'Two hearts, one beautiful journey',
  introTamil: 'திருமண வரவேற்பு',
  groom: 'Prasanth',
  bride: 'Hajira',
  event: 'WEDDING RECEPTION',
  inviteLine: 'we cordially invite you & your family',
  day: 'SUNDAY',
  date: '13',
  monthYear: 'DECEMBER  ·  2026',
  time: '6:00 PM onwards',
  venueLabel: 'THE VENUE',
  venue: 'Vinayaga Mahal',
  city: 'Thanjavur',
  closing: 'Your presence makes it special',
  monogram: 'P & H',
};

// Camera moves over the photo. cx/cy are points in the photo's own pixels
// (photo is PHOTO.width x PHOTO.height); zoom 1 = photo fills the frame height.
export const SHOTS = {
  full: {from: 3.2, to: 11.0, start: {cx: 512, cy: 760, zoom: 1.0}, end: {cx: 512, cy: 690, zoom: 1.14}},
  faces: {from: 9.8, to: 16.8, start: {cx: 470, cy: 560, zoom: 2.15}, end: {cx: 610, cy: 560, zoom: 2.27}},
  hands: {from: 15.6, to: 22.5, start: {cx: 560, cy: 1080, zoom: 1.75}, end: {cx: 560, cy: 960, zoom: 1.85}},
};

// Scene changes (cross-dissolve centred on each time).
export const CUTS = {introToFull: 4.0, fullToFaces: 10.5, facesToHands: 16.3};
export const DISSOLVE = 0.7; // half-length of each dissolve

export const COLORS = {gold: 'rgb(236,205,150)', cream: 'rgb(250,240,225)'};
