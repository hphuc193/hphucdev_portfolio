---
name: video-frame-extractor
description: >-
  Extract frames, keyframes, and timestamped contact sheets from video files (.mp4, .webm, .mov) using OpenCV or FFmpeg to analyze web animations, UI transitions, and motion choreography. Use when the user asks to cut frames from a video or inspect motion effects frame-by-frame.
---

# Video Frame Extractor

Extracts timestamped keyframes and multi-panel contact sheets from any video file so visual effects, timing curves, 3D transforms, and UI transitions can be inspected directly.

## Workflow

1. Run the extraction script [extract_frames.py](./scripts/extract_frames.py):
   ```powershell
   python .agents/skills/video-frame-extractor/scripts/extract_frames.py --input "<video_path>" --output "<output_dir>" --count 24
   ```
2. Optional flags:
   - `--count N`: Number of evenly spaced keyframes to extract (default: `24`).
   - `--fps F`: Extract at fixed frame rate `F` frames/sec instead of `--count`.
   - `--scene-threshold T`: Also capture frames where visual change exceeds threshold `T` (default: `18.0`).
   - `--cols C`: Columns per contact sheet grid (default: `4`).
3. Inspect the generated `sheet_1.jpg`, `sheet_2.jpg`, ... contact sheets (and individual `frame_*.jpg` files when fine timing details are needed) using `read_file`.
4. Clean up temporary extracted frames from `scratch/` if they are no longer needed after analysis.
