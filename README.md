# YTD4Ableton

A free Max for Live audio effect that pulls audio from a link with [yt-dlp](https://github.com/yt-dlp/yt-dlp) and drops it straight onto your Ableton Live arrangement, at the playhead. Paste a link, hit a button, get a clip.

**Works on:** macOS with Ableton Live 12.2 or newer and Max for Live (tested). Windows should work but is untested.

<div align="center">

**[⬇ Download (ZIP)](https://github.com/Kris102/YTD4Ableton/archive/refs/heads/main.zip)  ·  [How to install](#how-to-install)  ·  [How to use](#use)  ·  [Something broke?](#troubleshooting)  ·  [Contact me](#need-help)**

</div>

![YTD4Ableton in Ableton Live: a downloaded track placed on the timeline](docs/hero-2.png)

- Paste a link into the box and click **Download**. The button shows Downloading... while it works, then Success.
- Segmented progress bar (grey idle, blue while downloading, green when done) and a big percentage readout.
- Saves WAV files to `User Library/Samples/YT Downloads`, so they also show up in Live's browser. (WAV needs ffmpeg, which the installer sets up if you have Homebrew. Without it you get m4a files instead.)

The device passes audio through untouched; it just needs a spot on an **audio track**.

![The device up close](docs/device-2.png)

## How to install

Follow the steps in order. No coding needed.

### Fastest way (Mac): one copy-paste

1. Open **Terminal** (press **Cmd + Space**, type `Terminal`, press **Enter**).
2. Paste this whole line and press **Enter**:

```
bash -c "$(curl -fsSL https://raw.githubusercontent.com/Kris102/YTD4Ableton/main/install.command)"
```

3. Wait until it says **Done**. It downloads everything and puts it in the right place for you.
4. Restart Ableton. Open **Audio Effects**, then **Max Audio Effect**, and drag **YTD4Ableton** onto an **audio track**.

Prefer to do it by hand, or something went wrong? Use the step-by-step version below.

### Mac, step by step (about 2 minutes)

**Step 1: Check you have the right Ableton.**
You need Ableton Live **12.2 or newer** with **Max for Live** (Suite, or Standard with the Max for Live add-on).

**Step 2: Download the files.**
Click **[Download the ZIP](https://github.com/Kris102/YTD4Ableton/archive/refs/heads/main.zip)**. It saves to your Downloads folder.

**Step 3: Unzip it.**
Open your Downloads folder and double-click the ZIP. A folder called `YTD4Ableton-main` appears.

**Step 4: Open Terminal.**
Press **Cmd + Space**, type `Terminal`, and press **Enter**.

**Step 5: Type `bash` and one space.**
Type the word `bash`, then press the space bar once. Don't press Enter yet.

**Step 6: Drag the installer into Terminal.**
Open the `YTD4Ableton-main` folder. Drag the file **`install.command`** into the Terminal window. Its location fills in by itself.

**Step 7: Press Enter and wait.**
Wait until Terminal says **Done**. The first time can take a few minutes. The installer puts the files in the right place and gets the download tool (yt-dlp) for you.

**Step 8: Restart Ableton.**
Quit Ableton completely and open it again.

**Step 9: Add the device.**
In the browser on the left, open **Audio Effects**, then **Max Audio Effect**. Drag **YTD4Ableton** onto an **audio track**.

**Step 10: You're ready.**
Jump to [How to use](#use).

### Windows or manual install

**Step 1:** Check you have Ableton Live **12.2 or newer** with **Max for Live**.

**Step 2:** Download the ZIP and unzip it.

**Step 3:** Install [yt-dlp](https://github.com/yt-dlp/yt-dlp) and [ffmpeg](https://ffmpeg.org/). On Windows, open PowerShell and run these two commands, one after the other: `winget install yt-dlp.yt-dlp` and `winget install Gyan.FFmpeg`. Windows support is **untested**, please report issues.

**Step 4:** Copy everything inside the `device` folder into your Live User Library:
- Mac: `~/Music/Ableton/User Library/Presets/Audio Effects/Max Audio Effect/`
- Windows: `Documents\Ableton\User Library\Presets\Audio Effects\Max Audio Effect\`

**Step 5:** Restart Ableton.

**Step 6:** Drag **YTD4Ableton** onto an audio track. All the files must stay together in the same folder.

## Use

1. Put the playhead where you want the clip.
2. Paste a link into the box and click **Download**.
3. The clip lands on the track at the playhead when the bar turns green.

## Updating and removing

- **Update:** run the one-line installer again, then delete the device from your track and drag it in again.
- **Remove:** delete the YTD4Ableton files from `Presets/Audio Effects/Max Audio Effect/` in your User Library. Downloaded audio stays in `Samples/YT Downloads` until you delete it.

## Troubleshooting

| Message | Fix |
| --- | --- |
| `brew install yt-dlp` fails with a `deno` / Xcode error (older macOS, e.g. 12) | Don't use Homebrew for yt-dlp. Run `install.command`, which downloads the standalone yt-dlp straight into the device folder. |
| `yt-dlp not found` | Run the one-line installer again (Mac), or install yt-dlp yourself (Windows: `winget install yt-dlp.yt-dlp`). |
| `code null signal SIGKILL` | macOS killed a standalone yt-dlp binary placed next to the device. Delete it and use the Homebrew install instead. |
| `The page needs to be reloaded` | Your yt-dlp is out of date. If it came from Homebrew run `brew upgrade yt-dlp`; otherwise run the one-line installer again. YouTube changes often, so update regularly. |
| Bar or percentage stay at 0 | Update yt-dlp (see the row above). |
| Nothing happens when you click Download | After updating the files, delete the device from the track and drag it in again, because Live keeps the old copy loaded. Also check the link starts with `https://`. |
| `Paste a full https:// link first` | The box needs the whole link, starting with `https://`. |
| `Saved, but Live refused to place it` | The device must be on an **audio** track and Live must be 12.2+. The file is still in `YT Downloads`. |

## Need help?

Stuck on the install, or something not working? Message me on Instagram: **[@kri5hang](https://instagram.com/kri5hang)**. Send a screenshot of the grey status line under the progress bar and I'll point you in the right direction. You can also [open an issue](https://github.com/Kris102/YTD4Ableton/issues).

## Customise

- **Background**: replace `ytbg.jpg` with any picture (about 800x320 looks right).
- **Edit the device**: `tools/amxd.py` unpacks the `.amxd` to plain JSON and packs it back, so changes show up as normal diffs.
- The download logic lives in `ytdl.js` (Node for Max); the timeline placement is in `ytinsert.js`; the progress bar and percentage are drawn by `ytbar_ui.js` and `ytpct_ui.js`.

## Responsible use

This tool just runs yt-dlp. Download only audio you have the right to use, and respect the terms of the sites you use it on. It is not affiliated with Ableton, Cycling '74, YouTube or the yt-dlp project.

## License

MIT, see [LICENSE](LICENSE).
