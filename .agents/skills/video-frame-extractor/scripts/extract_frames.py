import argparse
import math
import os
import cv2
import numpy as np


def extract_frames(
    input_path: str,
    output_dir: str,
    count: int = 24,
    fps_override: float | None = None,
    cols: int = 4,
    thumb_width: int = 480,
) -> None:
    src = os.path.normpath(input_path)
    out = os.path.normpath(output_dir)
    os.makedirs(out, exist_ok=True)

    cap = cv2.VideoCapture(src)
    if not cap.isOpened():
        raise RuntimeError(f"Cannot open video file: {src}")

    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    duration = total_frames / fps if fps > 0 else 0.0

    print(f"Video: {width}x{height} | {fps:.2f} fps | {total_frames} frames | {duration:.2f}s")

    if fps_override and fps_override > 0:
        step = max(1, int(round(fps / fps_override)))
        indices = list(range(0, total_frames, step))
    else:
        n = min(max(1, count), max(1, total_frames))
        indices = [int(round(i * (total_frames - 1) / max(1, n - 1))) for i in range(n)]

    saved_thumbs: list[np.ndarray] = []
    thumb_height = max(1, int(round(thumb_width * height / max(1, width))))

    for idx in indices:
        cap.set(cv2.CAP_PROP_POS_FRAMES, idx)
        ok, frame = cap.read()
        if not ok or frame is None:
            continue

        t_sec = idx / fps
        labeled = frame.copy()
        label = f"#{idx} | {t_sec:.2f}s"
        cv2.rectangle(labeled, (12, 12), (240, 52), (10, 15, 30), -1)
        cv2.putText(
            labeled,
            label,
            (20, 40),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.8,
            (56, 189, 248),
            2,
            cv2.LINE_AA,
        )

        frame_path = os.path.join(out, f"frame_{idx:04d}.jpg")
        cv2.imwrite(frame_path, labeled, [cv2.IMWRITE_JPEG_QUALITY, 92])
        saved_thumbs.append(cv2.resize(labeled, (thumb_width, thumb_height), interpolation=cv2.INTER_AREA))

    cap.release()

    if not saved_thumbs:
        raise RuntimeError("No frames were extracted from the video.")

    per_sheet = cols * 2
    num_sheets = math.ceil(len(saved_thumbs) / per_sheet)
    blank = np.zeros((thumb_height, thumb_width, 3), dtype=np.uint8)

    for s in range(num_sheets):
        chunk = saved_thumbs[s * per_sheet : (s + 1) * per_sheet]
        while len(chunk) < per_sheet:
            chunk.append(blank)
        rows = []
        for r in range(2):
            rows.append(np.hstack(chunk[r * cols : (r + 1) * cols]))
        sheet = np.vstack(rows)
        sheet_path = os.path.join(out, f"sheet_{s + 1}.jpg")
        cv2.imwrite(sheet_path, sheet, [cv2.IMWRITE_JPEG_QUALITY, 92])
        print(f"Saved contact sheet: {sheet_path}")

    print(f"Done. Extracted {len(indices)} frames to {out}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Extract timestamped keyframes and contact sheets from a video.")
    parser.add_argument("--input", required=True, help="Input video file path")
    parser.add_argument("--output", required=True, help="Output directory for frames and sheets")
    parser.add_argument("--count", type=int, default=24, help="Number of evenly spaced frames")
    parser.add_argument("--fps", type=float, default=None, help="Extract at specific FPS instead of --count")
    parser.add_argument("--cols", type=int, default=4, help="Columns per contact sheet")
    args = parser.parse_args()

    extract_frames(args.input, args.output, count=args.count, fps_override=args.fps, cols=args.cols)
