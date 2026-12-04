// What the piano and the records play: real pieces by real composers. The piano plays one
// recorded performance, a 1920s player-piano roll; the records play public-domain scores typeset
// by the Mutopia Project (mutopiaproject.org) and turned into MIDI files with LilyPond.
// The files are in assets/music/; assets/music/README.md lists each source and its terms.
//
// To add a piece, put its .mid file in assets/music/ and add a line here. An .mp3 works too for the
// records (it plays as it is, without the keys moving). Only add music you are free to publish.
// bpm is the quarter-note tempo to play at; leave it out to keep the file's own.
// recorded: true plays the file exactly as it is (for a real performance, like a roll scan);
// level raises or lowers a quiet or loud file.

export const PIECES = {
  // ---- the piano's piece: a reproducing-piano roll, scanned to MIDI
  manilove: { title: 'The Man I Love', composer: 'George Gershwin', year: 1924, file: 'the-man-i-love-ampico-209613.mid', recorded: true, level: 1.2, performer: 'Adam Carroll', medium: 'an Ampico piano roll' },
  // ---- ragtime: Scott Joplin and friends, 1899–1909
  entertainer: { title: 'The Entertainer', composer: 'Scott Joplin', year: 1902, file: 'the-entertainer.mid', bpm: 84, ftp: 'JoplinS/entertainer' },
  maple: { title: 'Maple Leaf Rag', composer: 'Scott Joplin', year: 1899, file: 'maple-leaf-rag.mid', bpm: 96, ftp: 'JoplinS/maple' },
  bethena: { title: 'Bethena, a Concert Waltz', composer: 'Scott Joplin', year: 1905, file: 'bethena.mid', bpm: 144, ftp: 'JoplinS/bethena' },
  elite: { title: 'Elite Syncopations', composer: 'Scott Joplin', year: 1902, file: 'elite-syncopations.mid', bpm: 88, ftp: 'JoplinS/EliteSyncopations' },
  winners: { title: 'The Easy Winners', composer: 'Scott Joplin', year: 1901, file: 'the-easy-winners.mid', bpm: 88, ftp: 'JoplinS/winners' },
  search: { title: 'Search-Light Rag', composer: 'Scott Joplin', year: 1907, file: 'search-light-rag.mid', bpm: 92, ftp: 'JoplinS/search' },
  sunflower: { title: 'Sun Flower Slow Drag', composer: 'Scott Joplin and Scott Hayden', year: 1901, file: 'sun-flower-slow-drag.mid', bpm: 76, ftp: 'JoplinS/sun-flower-slow-drag' },
  peacherine: { title: 'Peacherine Rag', composer: 'Scott Joplin', year: 1901, file: 'peacherine-rag.mid', bpm: 88, ftp: 'JoplinS/peacherine' },
  pineapple: { title: 'Pine Apple Rag', composer: 'Scott Joplin', year: 1908, file: 'pineapple-rag.mid', bpm: 92, ftp: 'JoplinS/PineappleRag' },
  sugarcane: { title: 'Sugar Cane', composer: 'Scott Joplin', year: 1908, file: 'sugar-cane.mid', bpm: 92, ftp: 'JoplinS/sugar-cane' },
  original: { title: 'Original Rags', composer: 'Scott Joplin', year: 1899, file: 'original-rags.mid', bpm: 92, ftp: 'JoplinS/original' },
  strenuous: { title: 'The Strenuous Life', composer: 'Scott Joplin', year: 1902, file: 'the-strenuous-life.mid', bpm: 96, ftp: 'JoplinS/TheStrenuousLife' },
  something: { title: 'Something Doing', composer: 'Scott Joplin and Scott Hayden', year: 1903, file: 'something-doing.mid', bpm: 90, ftp: 'JoplinS/SomethingDoing' },
  wallstreet: { title: 'Wall Street Rag', composer: 'Scott Joplin', year: 1909, file: 'wall-street-rag.mid', bpm: 88, ftp: 'JoplinS/WallStreetRag' },
  breeze: { title: 'A Breeze from Alabama', composer: 'Scott Joplin', year: 1902, file: 'a-breeze-from-alabama.mid', bpm: 92, ftp: 'JoplinS/a-breeze-from-alabama' },
  eugenia: { title: 'Eugenia', composer: 'Scott Joplin', year: 1906, file: 'eugenia.mid', bpm: 84, ftp: 'JoplinS/eugenia' },
  solace: { title: 'Solace, a Mexican Serenade', composer: 'Scott Joplin', year: 1909, file: 'solace.mid', bpm: 66, ftp: 'JoplinS/solace' },
  possum: { title: 'Possum and Taters', composer: 'Charles Hunter', year: 1900, file: 'possum-and-taters.mid', ftp: 'HunterC/PossumAndTaters' },
  // ---- carols, in their old hymnal and original settings
  silent: { title: 'Silent Night', composer: 'Franz Xaver Gruber', year: 1818, file: 'silent-night-1818.mid', bpm: 80, verses: 2, festive: true, ftp: 'GruberFX/stille-orig' },
  comeall: { title: 'O Come, All Ye Faithful', composer: 'John Francis Wade', year: 1751, file: 'o-come-all-ye-faithful.mid', bpm: 100, verses: 2, festive: true, ftp: 'WadeJF/adeste' },
  midnight: { title: 'It Came Upon the Midnight Clear', composer: 'Richard Storrs Willis', year: 1850, file: 'it-came-upon-the-midnight-clear.mid', bpm: 76, verses: 2, festive: true, ftp: 'WillisRS/carol' },
  bethlehem: { title: 'O Little Town of Bethlehem', composer: 'Lewis H. Redner', year: 1868, file: 'o-little-town-of-bethlehem.mid', bpm: 88, verses: 2, festive: true, ftp: 'RednerLH/st_louis' },
  noel: { title: 'The First Noel', composer: 'Traditional English carol', year: 1833, file: 'the-first-noel.mid', bpm: 100, verses: 2, festive: true, ftp: 'Traditional/first_noel' },
  wenceslas: { title: 'Good King Wenceslas', composer: 'Traditional, from Piae Cantiones', year: 1582, file: 'good-king-wenceslas.mid', bpm: 104, verses: 2, festive: true, ftp: 'Anonymous/GoodKingWenceslas' },
};

// The sounds a piece can be played in. The grand is the sampled piano; the others are drawn in
// audio.js.
export const VOICES = {
  grand: 'on the grand piano',
  upright: 'on an old upright',
  rhodes: 'on an electric piano',
  celesta: 'on a celesta',
  synth: 'on a little synth piano',
};

const RAGS = ['entertainer', 'maple', 'bethena', 'elite', 'winners', 'search', 'sunflower', 'peacherine', 'pineapple', 'sugarcane', 'original', 'strenuous', 'something', 'wallstreet', 'breeze', 'eugenia', 'solace', 'possum'];
const CAROLS = ['silent', 'comeall', 'midnight', 'bethlehem', 'noel', 'wenceslas'];

// The piano plays one piece, all year.
export function pianoSet() {
  return ['manilove'];
}

// One piece per record, each with its own sound. In the holidays every third record is a carol.
export function recordPick(index, festive) {
  if (!(index >= 0)) return null;
  let name, voice;
  if (festive && index % 3 === 0) {
    name = CAROLS[(index / 3) % CAROLS.length];
    voice = ['celesta', 'rhodes', 'synth', 'grand'][(index / 3) % 4];
  } else {
    const k = festive ? index - Math.floor(index / 3) - 1 : index;
    name = RAGS[k % RAGS.length];
    voice = ['upright', 'grand', 'rhodes', 'synth'][index % 4];
  }
  return { name, piece: PIECES[name], voice };
}

export const credit = (p) => `${p.title}, ${p.composer} (${p.year})${p.performer ? `, played by ${p.performer} on ${p.medium}` : ''}`;
