export default {
  lede: 'A driving game that runs in a laptop browser and uses your phone as the steering wheel. There is nothing to install and no account to create.',
  facts: { Role: 'Sole developer', Context: 'Base44 × Nitro by Overwolf Web Game Contest', Play: 'Three missions in four cities, including Lagos', Tools: 'React, TypeScript, Canvas, WebRTC, PeerJS', 'AI assistance': 'AI-assisted development, stated in the repository' },
  video: ['last-signal', 'last-signal-gameplay', 1280, 720, 'Last Signal trailer, 59 seconds', 'The trailer, 59 seconds. Scenes are labelled on screen as game footage, illustration or concept art.'],
  sections: [
    ['How the two screens connect', `<p>The laptop shows a QR code. Scanning it opens the controller on the phone, and the two browsers then talk directly over a WebRTC data channel. If the networks block a direct route, a relay carries the inputs. The game is drawn on the laptop, so no video is streamed.</p>`],
    ['What you do', `<ul><li><strong>Courier Escape:</strong> deliver a package without wrecking it.</li><li><strong>Crime City Pursuit:</strong> reach extraction as police pressure rises.</li><li><strong>Rescue Run:</strong> collect survivors and bring them to a safe zone.</li></ul><p>Keyboard controls work too, so a phone is optional.</p>`],
    ['Testing', `<p>The repository reports 108 passing automated tests. I also completed ten acceptance checks by hand on physical devices.</p>`],
  ],
  figures: [['last-signal-gameplay', 1590, 690, 'Top-down view of a gold car driving past Tafawa Balewa Square in Lagos, with speed, package health and a minimap.', 'Gameplay on Lagos Island with a phone linked as the controller.']],
  limits: ['Steering delay depends on the connection. The capture above shows about 400 ms.', 'A fourth mission, Zombie Outbreak, is not playable yet.'],
  links: { Play: 'https://last-signal-drive.base44.app/', Repository: 'https://github.com/DataGuy-Eterniti/last-signal-escape-city' },
};
