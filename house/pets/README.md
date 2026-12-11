# Pet recordings

These are short excerpts of real animals, at their recorded pitch and speed.
Each pet has two different takes; the player chooses one for a response.

| Files | Original recording | Creator | License |
| --- | --- | --- | --- |
| `golden_1.mp3`, `golden_2.mp3` | [Animal - Dog, Retriever (Teen)](https://freesound.org/people/colinpoh/sounds/146343/) | colinpoh | CC0 1.0 |
| `collie_1.mp3`, `collie_2.mp3` | [Dog Barks.wav](https://freesound.org/people/UnderlinedDesigns/sounds/191687/) | UnderlinedDesigns | CC0 1.0 |
| `cat_1.mp3`, `cat_2.mp3` | [Cat meowing x5](https://freesound.org/people/peridactyloptrix/sounds/214759/) | peridactyloptrix | CC0 1.0 |

The retriever and collie were recorded with a Zoom H4n; the cat with a
Marantz PMD661 and Rode NTG-2. The retriever excerpt comes from the author's
high-quality Freesound preview. The collie and cat excerpts come via
[ESC-50](https://github.com/karolpiczak/ESC-50), specifically its copies of
the CC0 Freesound originals linked above. These individual source licenses
are separate from the license of the complete ESC-50 collection.

Preparation retains the full attack and decay around each call. It only
converts to mono, applies a fixed gain per animal, and fades the first 5 ms
and final 40 ms to avoid clicks. There is no pitch shift, time stretching,
noise gate, or added reverberation in these files. Peak headroom is about
6 dB for dogs and 8 dB for the cat; quieter takes retain their original
relative levels.

`audio-sources.json` records the original URLs, checksums, exact excerpt
times, and gain. Rebuild with Python 3 and FFmpeg (including libmp3lame):

```sh
python3 music-house/tools/calls.py --download --ffmpeg /path/to/ffmpeg
```

License: [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/).
