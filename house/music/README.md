# Music

## The background music (`bgm/`)

Five pieces by Sascha Ende, played softly in turn while the page is open, in the order below:
the three gentle ones first, then the two livelier ones. Each visit opens with one of the gentle
pieces, a different one each time. Downloaded from
[ende.app](https://ende.app) (formerly filmmusic.io), where all his music is licensed
[CC BY 4.0](https://ende.app/standard-license) and he makes the credit optional; the page credits
him anyway, in the music pill's tooltip and for a few seconds under the room when each piece
begins. The files were re-encoded smaller for the web (128 kbps; Silken Notes, which is mono,
96 kbps); their tags, with the licence and the song's page, are kept.

| File | Piece | Length | Page |
| --- | --- | --- | --- |
| `silent-movie-72.mp3` | Silent Movie 72 (gentle) | 1:57 | https://ende.app/en/song/12493-silent-movie-72 |
| `silent-movie-69.mp3` | Silent Movie 69 (gentle) | 1:35 | https://ende.app/en/song/12489-silent-movie-69 |
| `silken-notes.mp3` | Silken Notes (gentle) | 2:47 | https://ende.app/en/song/12285-silken-notes |
| `silent-movie-141.mp3` | Silent Movie 141 | 1:50 | https://ende.app/en/song/13489-silent-movie-141 |
| `silent-movie-4.mp3` | Silent Movie 4 | 3:46 | https://ende.app/en/song/12457-silent-movie-4 |

To change the list or its order, edit `TRACKS` in `studio/src/bgm.js` (`gentle` marks the
pieces a visit may open with; `lufs` is each file's measured loudness, used to even them out).

## The piano's piece

| File | Piece | Composer | Performer | Source |
| --- | --- | --- | --- | --- |
| `the-man-i-love-ampico-209613.mid` | The Man I Love (1924) | George Gershwin | Adam Carroll, Ampico reproducing-piano roll 209613 (late 1920s) | Roll scanned to MIDI by Terry Smythe (Winnipeg); file from kunstderfuge.com |

The file is a scan of a real 1920s performance, so the studio plays it exactly as it is. The
composition: Gershwin's music was published in 1924 and is in the public domain in the United
States; Gershwin died in 1937, so his music is also out of copyright where the term is the
author's life plus 70 years, Singapore included (Ira Gershwin's lyrics are not, but the piano
plays no words). The roll was issued before 1931.

**Terms of the file.** The MIDI file carries this notice in its own data: "(c)onclassical,
(nc)smythe, 2010 … NO ONE MAY REPUBLISH THIS FILE WITHOUT PERMISSION. COMMERCIAL USES OF THIS
FILE IS STRICTLY PROHIBITED", with terms at kunstderfuge.com/notes.htm. Terry Smythe released his
roll scans for non-commercial use. A website serves the file to every visitor, so ask
kunstderfuge.com (and, if possible, Terry Smythe) for permission before publishing it. The notice
is left in the file as it came.

## The records

Every other piece here was written by a real composer and is in the public domain. The scores come from
the [Mutopia Project](https://www.mutopiaproject.org/), whose volunteers typeset public-domain
editions; each of these is marked Public Domain there. The MIDI files were made from Mutopia's
LilyPond sources with LilyPond 2.25 (four needed small syntax updates to compile: Maple Leaf
Rag, Sugar Cane, Solace and Magnetic Rag, which is not used). The notes are exactly the score's; the
studio only chooses the tempo and adds the small unevenness of a human player (`midi.js`).

| File | Piece | Composer | Year | Mutopia source |
| --- | --- | --- | --- | --- |
| `the-entertainer.mid` | The Entertainer | Scott Joplin | 1902 | [ftp/JoplinS/entertainer](https://www.mutopiaproject.org/ftp/JoplinS/entertainer/) |
| `maple-leaf-rag.mid` | Maple Leaf Rag | Scott Joplin | 1899 | [ftp/JoplinS/maple](https://www.mutopiaproject.org/ftp/JoplinS/maple/) |
| `bethena.mid` | Bethena, a Concert Waltz | Scott Joplin | 1905 | [ftp/JoplinS/bethena](https://www.mutopiaproject.org/ftp/JoplinS/bethena/) |
| `elite-syncopations.mid` | Elite Syncopations | Scott Joplin | 1902 | [ftp/JoplinS/EliteSyncopations](https://www.mutopiaproject.org/ftp/JoplinS/EliteSyncopations/) |
| `the-easy-winners.mid` | The Easy Winners | Scott Joplin | 1901 | [ftp/JoplinS/winners](https://www.mutopiaproject.org/ftp/JoplinS/winners/) |
| `search-light-rag.mid` | Search-Light Rag | Scott Joplin | 1907 | [ftp/JoplinS/search](https://www.mutopiaproject.org/ftp/JoplinS/search/) |
| `sun-flower-slow-drag.mid` | Sun Flower Slow Drag | Scott Joplin and Scott Hayden | 1901 | [ftp/JoplinS/sun-flower-slow-drag](https://www.mutopiaproject.org/ftp/JoplinS/sun-flower-slow-drag/) |
| `peacherine-rag.mid` | Peacherine Rag | Scott Joplin | 1901 | [ftp/JoplinS/peacherine](https://www.mutopiaproject.org/ftp/JoplinS/peacherine/) |
| `pineapple-rag.mid` | Pine Apple Rag | Scott Joplin | 1908 | [ftp/JoplinS/PineappleRag](https://www.mutopiaproject.org/ftp/JoplinS/PineappleRag/) |
| `sugar-cane.mid` | Sugar Cane | Scott Joplin | 1908 | [ftp/JoplinS/sugar-cane](https://www.mutopiaproject.org/ftp/JoplinS/sugar-cane/) |
| `original-rags.mid` | Original Rags | Scott Joplin | 1899 | [ftp/JoplinS/original](https://www.mutopiaproject.org/ftp/JoplinS/original/) |
| `the-strenuous-life.mid` | The Strenuous Life | Scott Joplin | 1902 | [ftp/JoplinS/TheStrenuousLife](https://www.mutopiaproject.org/ftp/JoplinS/TheStrenuousLife/) |
| `something-doing.mid` | Something Doing | Scott Joplin and Scott Hayden | 1903 | [ftp/JoplinS/SomethingDoing](https://www.mutopiaproject.org/ftp/JoplinS/SomethingDoing/) |
| `wall-street-rag.mid` | Wall Street Rag | Scott Joplin | 1909 | [ftp/JoplinS/WallStreetRag](https://www.mutopiaproject.org/ftp/JoplinS/WallStreetRag/) |
| `a-breeze-from-alabama.mid` | A Breeze from Alabama | Scott Joplin | 1902 | [ftp/JoplinS/a-breeze-from-alabama](https://www.mutopiaproject.org/ftp/JoplinS/a-breeze-from-alabama/) |
| `eugenia.mid` | Eugenia | Scott Joplin | 1906 | [ftp/JoplinS/eugenia](https://www.mutopiaproject.org/ftp/JoplinS/eugenia/) |
| `solace.mid` | Solace, a Mexican Serenade | Scott Joplin | 1909 | [ftp/JoplinS/solace](https://www.mutopiaproject.org/ftp/JoplinS/solace/) |
| `possum-and-taters.mid` | Possum and Taters | Charles Hunter | 1900 | [ftp/HunterC/PossumAndTaters](https://www.mutopiaproject.org/ftp/HunterC/PossumAndTaters/) |
| `silent-night-1818.mid` | Silent Night | Franz Xaver Gruber | 1818 | [ftp/GruberFX/stille-orig](https://www.mutopiaproject.org/ftp/GruberFX/stille-orig/) |
| `o-come-all-ye-faithful.mid` | O Come, All Ye Faithful | John Francis Wade | 1751 | [ftp/WadeJF/adeste](https://www.mutopiaproject.org/ftp/WadeJF/adeste/) |
| `it-came-upon-the-midnight-clear.mid` | It Came Upon the Midnight Clear | Richard Storrs Willis | 1850 | [ftp/WillisRS/carol](https://www.mutopiaproject.org/ftp/WillisRS/carol/) |
| `o-little-town-of-bethlehem.mid` | O Little Town of Bethlehem | Lewis H. Redner | 1868 | [ftp/RednerLH/st_louis](https://www.mutopiaproject.org/ftp/RednerLH/st_louis/) |
| `the-first-noel.mid` | The First Noel | Traditional English carol | 1833 | [ftp/Traditional/first_noel](https://www.mutopiaproject.org/ftp/Traditional/first_noel/) |
| `good-king-wenceslas.mid` | Good King Wenceslas | Traditional, from Piae Cantiones | 1582 | [ftp/Anonymous/GoodKingWenceslas](https://www.mutopiaproject.org/ftp/Anonymous/GoodKingWenceslas/) |

Silent Night is Gruber's original 1818 setting for voices and guitar. The other carols are the
standard hymnal settings: O Come, All Ye Faithful from *Cantus Diversi* (1751), It Came Upon the
Midnight Clear to Willis's tune "Carol" (1850), O Little Town of Bethlehem to Redner's "St. Louis"
(1868), The First Noel as published in 1833, and Good King Wenceslas to the 1582 *Piae Cantiones* tune.

To add a piece: put the `.mid` (or, for the records only, an `.mp3`) in this folder and add a line
to `PIECES` in `studio/src/music.js`. Only add music you are free to publish where the site is
served.
