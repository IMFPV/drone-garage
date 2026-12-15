<p align="center">
  <img src="docs/logo.png" width="150" alt="Drone Garage logo">
</p>

<h1 align="center">Drone Garage</h1>

<p align="center">
  <b>Every drone, every tune, every fix.</b><br>
  Betaflight 4.0 → 2026.12 · logbook · FC backups · parts &amp; costs · compare · upgrade · QR
</p>

<p align="center">
  <a href="../../releases/download/v2.0/Drone-Garage-2.0-Mac-AppleSilicon.zip"><img src="https://img.shields.io/badge/Mac-Apple%20Silicon-fed401?style=for-the-badge&logo=apple&logoColor=white&labelColor=111111" alt="Download for Mac (Apple Silicon)"></a>
  <a href="../../releases/download/v2.0/Drone-Garage-2.0-Mac-Intel.zip"><img src="https://img.shields.io/badge/Mac-Intel-fed401?style=for-the-badge&logo=apple&logoColor=white&labelColor=111111" alt="Download for Mac (Intel)"></a>
  <a href="../../releases/download/v2.0/Drone-Garage-2.0-Windows-x64.zip"><img src="https://img.shields.io/badge/Windows-x64-fed401?style=for-the-badge&logo=windows&logoColor=white&labelColor=111111" alt="Download for Windows"></a>
  <a href="../../releases/download/v2.0/Drone-Garage-2.0-Linux-x64.tar.gz"><img src="https://img.shields.io/badge/Linux-x64-fed401?style=for-the-badge&logo=linux&logoColor=white&labelColor=111111" alt="Download for Linux"></a>
  <a href="https://imfpv.github.io/drone-garage/"><img src="https://img.shields.io/badge/iPhone%20·%20Android-open%20the%20app-fed401?style=for-the-badge&logo=googlechrome&logoColor=white&labelColor=111111" alt="Open on iPhone or Android"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-2.0-111111" alt="Version 2.0">
  <img src="https://img.shields.io/badge/Betaflight-4.0%20→%202026.12-111111" alt="Betaflight 4.0 to 2026.12">
  <img src="https://img.shields.io/badge/price-free-fed401?labelColor=111111" alt="Free">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0-fed401?labelColor=111111" alt="GPL-3.0 license"></a>
  <a href="https://www.instagram.com/_ivanmole_/"><img src="https://img.shields.io/badge/by-IMFPV-fed401?logo=instagram&logoColor=white&labelColor=111111" alt="by IMFPV"></a>
</p>

![Drone Garage: the page of a drone with its logbook, current tune and parts](docs/cover.png)

<table>
  <tr>
    <td><img src="docs/img/slide-01.jpg" alt="Garage"></td>
    <td><img src="docs/img/slide-02.jpg" alt="Logbook"></td>
    <td><img src="docs/img/slide-03.jpg" alt="Tune sheet"></td>
    <td><img src="docs/img/slide-04.jpg" alt="Upgrade Betaflight"></td>
    <td><img src="docs/img/slide-05.jpg" alt="Parts and Pro"></td>
  </tr>
</table>

## Download

| | Version | Download | Needs |
|---|---|---|---|
| 🍎 **Mac (Apple Silicon)** | 2.0 | [**Drone-Garage-2.0-Mac-AppleSilicon.zip**](../../releases/download/v2.0/Drone-Garage-2.0-Mac-AppleSilicon.zip) | macOS 11+, M1 or later |
| 🍎 Mac (Intel) | 2.0 | [Drone-Garage-2.0-Mac-Intel.zip](../../releases/download/v2.0/Drone-Garage-2.0-Mac-Intel.zip) | macOS 11+, Intel |
| 🪟 Windows | 2.0 | [Drone-Garage-2.0-Windows-x64.zip](../../releases/download/v2.0/Drone-Garage-2.0-Windows-x64.zip) | Windows 10/11, 64-bit |
| 🐧 Linux | 2.0 | [Drone-Garage-2.0-Linux-x64.tar.gz](../../releases/download/v2.0/Drone-Garage-2.0-Linux-x64.tar.gz) | 64-bit |
| 📱 **iPhone · Android** | 2.0 | [**imfpv.github.io/drone-garage**](https://imfpv.github.io/drone-garage/) | Safari or Chrome, nothing to install |

All versions and release notes: [Releases](../../releases).

## Install (read this, it takes 1 minute)

**Mac**

1. Unzip and drag **Drone Garage** into **Applications**.
2. The app is not notarized by Apple (that needs a paid Apple developer account), so the first time
   macOS blocks it, sometimes saying the app **"is damaged"**. It is not.
   Open **Terminal** (Applications › Utilities › Terminal), paste this line and press **Return**:

   ```bash
   xattr -cr "/Applications/Drone Garage.app"
   ```

   If Terminal answers **Permission denied**, run it with `sudo` and type your Mac password
   (nothing shows while you type, that's normal):

   ```bash
   sudo xattr -cr "/Applications/Drone Garage.app"
   ```

   Then open Drone Garage again. You only do this once (and again after installing a new version).

**Windows**: unzip and run `Drone Garage.exe`. If SmartScreen warns about an unknown publisher: *More info → Run anyway*.

**Linux**: extract and run `./"Drone Garage"`.

**iPhone and Android**: open [**imfpv.github.io/drone-garage**](https://imfpv.github.io/drone-garage/) and add it to the home screen:

- **iPhone** (Safari): Share button → **Add to Home Screen**.
- **Android** (Chrome): ⋮ menu → **Add to Home screen** (or **Install app**).

It opens full screen with its own icon, like an app, and works without internet too.
Your drones stay on the phone. To move them between the phone and the computer, use
**Backup & manage** at the bottom of the garage: export the file on one, import it on the other.

> **Italiano:** su Mac trascina l'app in Applicazioni, poi apri il Terminale, incolla
> `xattr -cr "/Applications/Drone Garage.app"` e premi Invio. Se risponde *Permission denied*,
> scrivi `sudo` davanti e inserisci la password del Mac (mentre la scrivi non si vede niente, è normale).
> Serve una volta sola, anche se il Mac dice che l'app è danneggiata.
>
> **Telefono:** apri [imfpv.github.io/drone-garage](https://imfpv.github.io/drone-garage/) e aggiungila alla schermata Home
> (iPhone: Condividi → *Aggiungi alla schermata Home*; Android: menu ⋮ → *Aggiungi a schermata Home*).
> Si apre a tutto schermo come un'app e funziona anche senza rete.

Your drones saved with 1.x carry over: the app keeps using the same data folder.

## Your garage

<p align="center"><img src="docs/img/home.jpg" width="820" alt="The garage with four drones"></p>

Every drone gets a card with its parts, its Betaflight version and the last time you worked on it.
Search by name, part or brand. A drone with a broken part, or one to check, is flagged on its card.
Drop a blackbox log on the garage and it becomes a new drone with its tune already loaded.

## A logbook for each drone

<p align="center"><img src="docs/img/drone.jpg" width="820" alt="The page of a drone: logbook, current tune and parts"></p>

- **Tune changes**, with what changed: P 44 → 47, roll rate 55 → 60.
- **Blackbox logs**: the tune is read from the log header and kept, so you can load it again later.
- **FC backups**: paste or load the `diff all`. Download it, load its tune, or compare it with
  another backup line by line, ports, modes and OSD included.
- **Parts**: status (OK, to check, broken), price and fitting date. *Replace* keeps the old part in the history,
  and the drone shows the build cost and the total spent.
- **Repairs, notes and photos**.

## The tune sheet

<p align="center"><img src="docs/img/sheet.jpg" width="820" alt="The tune sheet with PID, rates and filters"></p>

PID, rates and filters with the names, defaults and ranges of **your** Betaflight version, from **4.0 to 2026.12**.
The simplified tuning sliders (4.3 and later) are computed exactly like the firmware.
Load the tune from a blackbox log or a CLI `diff`, save versions of it, take a screenshot,
and export a Betaflight-style `diff` ready to paste in the CLI.

## Upgrade Betaflight, compare tunes

<p align="center">
  <img src="docs/img/upgrade.jpg" width="49%" alt="Moving a tune from Betaflight 4.5 to 2026.12">
  <img src="docs/img/compare.jpg" width="49%" alt="Comparing two tunes">
</p>

Pasting an old `diff all` into a new Betaflight often fails. **Upgrade** shows what is renamed, gone, new
or reset, swaps D Min and D Max where 2025.12 changed them, and gives you the CLI made for the new version.
**Compare** puts any two tunes, tune versions, backups or drones side by side.

## QR label

<p align="center"><img src="docs/img/qr.jpg" width="820" alt="QR label of a drone"></p>

A label for the drone or its case. Scan it with the phone camera: you get the tune ready for the CLI,
or the drone details.

## Pro mode: one garage per client

<p align="center"><img src="docs/img/client.jpg" width="820" alt="A client's garage with work history"></p>

For tuners and builders: each client has their own garage, with contacts, drones,
the full work history (with photos) and a work report ready to send.

## On the phone

<p align="center">
  <img src="docs/img/phone-home.jpg" width="260" alt="The garage on a phone">
  <img src="docs/img/phone-drone.jpg" width="260" alt="A drone on a phone">
</p>

The same app, on the phone: open [**imfpv.github.io/drone-garage**](https://imfpv.github.io/drone-garage/) and add it to the home screen.
Load blackbox logs and CLI diffs from the Files app or Google Drive.

## Betaflight versions

Each supported version is a data file in [`versions/`](versions/), generated from the firmware itself:
the script builds the Betaflight simulator (SITL), reads every CLI setting with its default, range and
allowed values, fills the few the simulator doesn't compile from the source code, and checks the slider
math against the firmware. New Betaflight releases can be added without reinstalling:
**Update list** next to the version menu downloads the new files from this repository.

To add a new Betaflight release:

```bash
tools/betaflight-versions/add-version.sh 2027.6.1
```

## Privacy

No account, no ads, no tracking. Your drones are saved on your computer (or on your phone, in the phone version).
The app only goes online to check for new Betaflight version files on this repository.

## Build from source

Web page (single HTML file):

```bash
cd web
python3 build.py        # writes web/index.html, and the phone version in docs/ (GitHub Pages)
```

Desktop app (Electron):

```bash
cd desktop
npm install
python3 mkapp.py        # copies web/index.html into desktop/app with local fonts
npx electron-packager . "Drone Garage" --platform=darwin --arch=arm64 --icon=icon --out=out
# other targets: --platform=darwin --arch=x64 | --platform=win32 --arch=x64 | --platform=linux --arch=x64
```

## License and credits

Drone Garage is free software under the **GNU General Public License v3.0 or later**: see [LICENSE](LICENSE).

- **Betaflight** firmware: the simplified tuning slider formulas, default values and ranges are derived from its source code (GPL-3.0-or-later).
- **Betaflight Configurator**: field labels and translations come from its language files (GPL-3.0).
- **Inter** font by the Inter Project Authors, SIL Open Font License 1.1 (`desktop/app/fonts/OFL-Inter.txt`).
- **QR Code Generator** by Kazuhiko Arase (MIT). “QR Code” is a registered trademark of DENSO WAVE INCORPORATED.
- Desktop app built with **Electron** (MIT).

Drone Garage is an independent tool. It is not affiliated with, endorsed by or supported by the Betaflight project;
the Betaflight name is only used to say which firmware versions it works with.
The Drone Garage logo and the IMFPV name and logo belong to IMFPV and are not covered by the GPL.
The drones in the screenshots are demo data.

Always check the values on your own drone before flying. Use at your own risk.
