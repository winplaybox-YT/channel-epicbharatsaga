# channel-epicbharatsaga

Public config and dry rendering scripts for @EpicBharatSaga. The engine and
bundled assets are installed from pinned private packages.

| Config | Legacy schedule (IST) | Composition |
|---|---|---|
| `epicbharatsaga` | Daily at 19:00 since 2026-11-10 | `EpicBharatSaga`, 1080×1920 |
| `ebs-season-long` | 11:30 on the five dates in `src/schedule.ts` | `EpicBharatSagaLong`, 1920×1080 |

Requires Node 20+, Python 3.12, and ffmpeg/ffprobe. For rendering, install the free Kokoro
dependencies (set `PYTHON` to the virtual environment interpreter if needed).

```sh
python -m pip install kokoro-onnx==0.4.9 soundfile==0.13.1
npm ci && npm run private && npm run check
./scripts/golden.sh
```

Golden compares props, narration specs, and metadata bytes for Shorts 44–48 and
season compilations 1, 3, 4, and 5. It renders 30 frames at full resolution for
Short #44 and long #5 with shared Kokoro narration; both lanes apply the same
final loudness normalization. Results go to `output/golden/`. To explicitly compare
an entire post, run `./scripts/golden.sh --full --case epicbharatsaga:44`.

Shadow uses the real schedules in dry mode and does not compare on days with no
slots for the selected config. Unwritten posts fail closed, as in the pinned
Remotion checkout. No command uploads to YouTube or social networks.

Private workflows need `WINPLAYBOX_PRIVATE_TOKEN`; local installs also support
`GH_DISPATCH_TOKEN` or `gh auth token`.