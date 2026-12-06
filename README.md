# YTD4Ableton

A Max for Live audio effect that pulls audio from a link with [yt-dlp](https://github.com/yt-dlp/yt-dlp) and drops it straight onto your Ableton Live arrangement, at the playhead. Paste a link, hit a button, get a clip.

**[⬇ Download (ZIP)](https://github.com/Kris102/YTD4Ableton/archive/refs/heads/main.zip)  ·  [How to install](#how-to-install)  ·  [How to use](#use)  ·  [Something broke?](#troubleshooting)**

![YTD4Ableton in Ableton Live: a downloaded track placed on the timeline](docs/hero.png)

- Paste a link into the box and click **Download**. The button shows Cancel while it works, then Success.
- **Start / end** boxes: grab only a slice of a track (`1:05`, `0:30` or `65`). Leave empty for the whole thing.
- Segmented progress bar (grey idle, blue while downloading, green when done) and a big percentage readout.
- Saves WAV files to `User Library/Samples/YT Downloads`, so they also show up in Live's browser.

The device passes audio through untouched; it just needs a spot on an **audio track**.

![The device up close](docs/device.png)

## Requirements (the installer handles the tools for you on Mac)

- Ableton Live **12.2 or newer** with **Max for Live** (Suite, or Standard + the add-on). Placing clips on the timeline uses a Live 12 API.
- [yt-dlp](https://github.com/yt-dlp/yt-dlp) and [ffmpeg](https://ffmpeg.org/) installed:
  - macOS: `brew install yt-dlp ffmpeg`
  - Windows: `winget install yt-dlp ffmpeg` (Windows support is **untested**, please report issues)
- Without ffmpeg it still downloads, as m4a, but slices and WAV conversion need ffmpeg.

## How to install

You need Ableton Live 12.2 or newer with Max for Live (Suite, or Standard with the Max for Live add-on). No coding needed.

### Mac (about 2 minutes)

1. **[Download the ZIP](https://github.com/Kris102/YTD4Ableton/archive/refs/heads/main.zip)** and double-click it in your Downloads folder to unzip it. You'll get a folder called `YTD4Ableton-main`.
2. Open **Terminal** (press Cmd + Space, type `Terminal`, press Enter).
3. Type the word `bash` and then **one space**. Don't press Enter yet.
4. Open the unzipped folder and **drag the file `install.command` into the Terminal window**. Its location fills in by itself.
5. Press **Enter** and wait until it says "Done". It may take a few minutes the first time.
6. **Restart Ableton.** In the browser on the left, open **Audio Effects, then Max Audio Effect**, and drag **YTD4Ableton** onto an **audio track**.

That's it. The installer puts the files in the right place and gets the download tool (yt-dlp) for you.

### Windows or manual install

1. Download the ZIP and unzip it.
2. Install [yt-dlp](https://github.com/yt-dlp/yt-dlp) and [ffmpeg](https://ffmpeg.org/) (for example with `winget install yt-dlp ffmpeg`). Windows support is **untested**, please report issues.
3. Copy everything inside the `device` folder into your Live User Library:
   - Mac: `~/Music/Ableton/User Library/Presets/Audio Effects/Max Audio Effect/`
   - Windows: `Documents\Ableton\User Library\Presets\Audio Effects\Max Audio Effect\`
4. Restart Ableton and drag **YTD4Ableton** onto an audio track. All the files must stay together in the same folder.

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
