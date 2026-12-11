"""Rebuild the house's natural pet calls from their credited source recordings.

Requires FFmpeg with libmp3lame. Example, from the repository root:
    python3 music-house/tools/calls.py --download --ffmpeg /path/to/ffmpeg

The source manifest pins the original files by SHA-256. Each species uses one
gain adjustment for both takes, preserving their natural relative dynamics.
No pitch shifting, denoising, time stretching, added reverb, or hard gating.
"""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import urllib.request


ROOT = Path(__file__).resolve().parents[2]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source-dir", type=Path,
                        default=Path(tempfile.gettempdir()) / "music-house-pet-audio")
    parser.add_argument("--output-dir", type=Path, default=ROOT / "house" / "pets")
    parser.add_argument("--ffmpeg", default=shutil.which("ffmpeg"))
    parser.add_argument("--download", action="store_true",
                        help="Download missing CC0 recordings from the manifest's source URLs.")
    args = parser.parse_args()
    if not args.ffmpeg:
        parser.error("FFmpeg was not found; pass --ffmpeg /path/to/ffmpeg")
    manifest = json.loads((ROOT / "house" / "pets" / "audio-sources.json").read_text())
    args.source_dir.mkdir(parents=True, exist_ok=True)
    args.output_dir.mkdir(parents=True, exist_ok=True)

    for kind, source in manifest["sources"].items():
        path = args.source_dir / source["filename"]
        if not path.exists():
            if not args.download:
                parser.error(f"Missing {path}; supply the source file or use --download")
            request = urllib.request.Request(source["download_url"],
                                             headers={"User-Agent": "MusicHouseAudioBuild/1.0"})
            with urllib.request.urlopen(request, timeout=45) as response:
                path.write_bytes(response.read())
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        if digest != source["sha256"]:
            raise ValueError(f"Source checksum changed: {path.name}; review it before rebuilding")

        for take in source["takes"]:
            start, end = take["start"], take["end"]
            duration = end - start
            filters = (f"atrim=start={start}:end={end},asetpts=PTS-STARTPTS,"
                       f"volume={source['gain_db']}dB,"
                       "afade=t=in:st=0:d=0.005:curve=hsin,"
                       f"afade=t=out:st={duration - 0.04:.6f}:d=0.04:curve=hsin")
            output = args.output_dir / take["output"]
            subprocess.run([args.ffmpeg, "-hide_banner", "-loglevel", "error", "-y",
                            "-i", str(path), "-vn", "-af", filters, "-ac", "1", "-ar", "44100",
                            "-codec:a", "libmp3lame", "-b:a", "160k", "-map_metadata", "-1",
                            "-metadata", f"title={kind.title()} — natural call",
                            "-metadata", f"artist={source['creator']}",
                            "-metadata", "copyright=CC0 1.0", str(output)], check=True)
            print(f"{output.name}: {duration:.2f} s, original pitch, {output.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
