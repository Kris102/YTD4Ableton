# YTD4Ableton

A Max for Live audio effect that pulls audio from a link with [yt-dlp](https://github.com/yt-dlp/yt-dlp) and drops it straight onto your Ableton Live arrangement, at the playhead. Paste a link, hit a button, get a clip.

![YTD4Ableton in Ableton Live: a downloaded track placed on the timeline](docs/hero.png)

- Paste a link into the box and click **Download**. The button shows Cancel while it works, then Success.
- **Start / end** boxes: grab only a slice of a track (`1:05`, `0:30` or `65`). Leave empty for the whole thing.
- Segmented progress bar (grey idle, blue while downloading, green when done) and a big percentage readout.
- Saves WAV files to `User Library/Samples/YT Downloads`, so they also show up in Live's browser.

The device passes audio through untouched; it just needs a spot on an **audio track**.

![The device up close](docs/device.png)

## Requirements

- Ableton Live **12.2 or newer** with **Max for Live** (Suite, or Standard + the add-on). Placing clips on the timeline uses a Live 12 API.
- [yt-dlp](https://github.com/yt-dlp/yt-dlp) and [ffmpeg](https://ffmpeg.org/) installed:
  - macOS: `brew install yt-dlp ffmpeg`
  - Windows: `winget install yt-dlp ffmpeg` (Windows support is **untested**, please report issues)
- Without ffmpeg it still downloads, as m4a, but slices and WAV conversion need ffmpeg.

## Install

**macOS, easy way:** download this repo (green **Code** button, then **Download ZIP**), unzip it, and double-click **`install.command`**. The first time, macOS may block it: right-click the file, choose **Open**, then **Open** again. It copies the device into your Ableton User Library, downloads yt-dlp next to it, and installs ffmpeg with [Homebrew](https://brew.sh) if you have it (ffmpeg is optional: without it downloads are m4a and the start/end slice is unavailable).

**By hand (macOS or Windows):**
1. Copy everything inside `device/` into a folder in your Live User Library, for example:
   - macOS: `~/Music/Ableton/User Library/Presets/Audio Effects/Max Audio Effect/`
   - Windows: `Documents\Ableton\User Library\Presets\Audio Effects\Max Audio Effect\`
2. In Live's browser open **Audio Effects, Max Audio Effect**, and drop **YTD4Ableton** on an audio track.

All the files must stay in the same folder as `YTD4Ableton.amxd`.

## Use

1. Put the playhead where you want the clip.
2. Paste a link into the box and click **Download** (optionally fill **start** / **end** first to grab just a slice).
3. The clip lands on the track at the playhead when the bar turns green.
4. Changed your mind? While it's downloading the button reads **Cancel**; click it to stop.

## Troubleshooting

| Message | Fix |
| --- | --- |
| `brew install yt-dlp` fails with a `deno` / Xcode error (older macOS, e.g. 12) | Don't use Homebrew for yt-dlp. Run `install.command`, which downloads the standalone yt-dlp straight into the device folder. |
| `yt-dlp not found` | Install it (see above). Homebrew or winget copies work best. |
| `code null signal SIGKILL` | macOS killed a standalone yt-dlp binary placed next to the device. Delete it and use the Homebrew install instead. |
| `The page needs to be reloaded` | Your yt-dlp is out of date. `brew upgrade yt-dlp`. YouTube changes often, so update regularly. |
| Bar or percentage stay at 0 | Update yt-dlp (`brew upgrade yt-dlp`). Slices may jump straight to full because yt-dlp reports progress differently for them. |
| `Saved, but Live refused to place it` | The device must be on an **audio** track and Live must be 12.2+. The file is still in `YT Downloads`. |

## Customise

- **Background**: replace `ytbg.jpg` with any picture (about 800x320 looks right).
- **Edit the device**: `tools/amxd.py` unpacks the `.amxd` to plain JSON and packs it back, so changes show up as normal diffs.
- The download logic lives in `ytdl.js` (Node for Max); the timeline placement is in `ytinsert.js`; the progress bar and percentage are drawn by `ytbar_ui.js` and `ytpct_ui.js`.

## Responsible use

This tool just runs yt-dlp. Download only audio you have the right to use, and respect the terms of the sites you use it on. It is not affiliated with Ableton, Cycling '74, YouTube or the yt-dlp project.

## License

MIT, see [LICENSE](LICENSE).
