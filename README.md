# The Glass

A gel-glass Dynamic Island for Windows. It floats at the top-center of your primary screen, stays on top, and lets clicks pass through everywhere except the island itself.

## Run it
1. Install Node.js (LTS) from https://nodejs.org
2. Double-click `Run-The-Glass.bat` (or run `npm install` then `npm start`)

## Make a real installer
`npm install` then `npm run dist`. The installer lands in `dist/` as "The Glass Setup 1.0.0.exe".

## Using it
- Click the island to expand or collapse it. Scroll over it to change volume.
- Everything else lives in the tray icon (bottom-right of the taskbar, maybe under the ^ arrow): activities, a file-share picker, settings (blur, tint, shine, accent, theme) and "Start with Windows".

## Honest notes
- Windows apps can't blur the desktop behind a transparent window, so the glass is tinted and shiny but doesn't blur your wallpaper. Raise "Tint" in settings if text is hard to read.
- Music, calls, messages, recording and navigation are demo content for now. Battery is real. Hooking them to Windows media controls and notifications needs native modules and is the natural next step.
