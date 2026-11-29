# TimeGarden – Version 1 (development 0.1.0)
Learning prototype, React Native / Expo SDK 54, JavaScript.

## Windows / Visual Studio Code
Install Node.js 22 LTS (or a compatible newer LTS). Extract the ZIP, open the TimeGarden-V1 folder in VS Code, then Terminal > New Terminal.
Run `npm install`, then `npm run web`. Open the localhost address printed by Expo if the browser does not open. Internet is required for the initial dependency download. For mobile, run `npm start` and use an Expo Go version compatible with SDK 54, or an appropriate emulator/development build. Stop with Ctrl+C. If PowerShell blocks npm.ps1, select Command Prompt as the terminal profile.

## Tests
Run `npm test` for the time/season logic checks. Manually verify launch, clock ticks, device date, season, time period, colours, sun/moon, help opening/closing, and mobile layout. Record actual results; do not assume they pass.

## Scope
First prototype only. Fixed time bands, UK seasons, simple shape graphics. No accurate astronomical sunrise/sunset, dragging, date selector or 2.5D artwork yet. Dependencies and graphical runtime have not been tested in the generation environment. Review course AI rules before using generated code in assessed work.

## Documentation
https://docs.expo.dev/workflow/web/
https://reactnative.dev/docs/getting-started
https://react.dev/reference/react/useEffect
