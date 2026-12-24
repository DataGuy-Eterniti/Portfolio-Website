export default {
  lede: 'A yes/no prompt proves that someone agreed. OmniHermes asks for the owner, live at the webcam, before an agent deletes, runs or pays for anything.',
  facts: { Role: 'Sole developer', Context: 'Hermes Agent Plugin Hackathon, November 2026', Runs: 'On device. No images stored, nothing sent.', Tools: 'Python, OpenCV YuNet and SFace, MediaPipe, MiniFASNet' },
  figure: ['omnihermes-blocked', 1495, 877, 'Terminal session. The user asks Hermes to delete a folder; OmniHermes blocks the action and tells the user to run the unlock command.', 'A delete request, refused while the gate is locked.'],
  sections: [
    ['How the gate works', `<ol class="steps"><li><b>Intercept.</b> Every tool call passes through a hook. While locked, only a short read-only allowlist gets through.</li><li><b>Verify.</b> Unlocking needs a face match, a passive anti-spoof check, a double blink and a random head turn.</li><li><b>Expire.</b> Risky actions are allowed for two minutes, then the gate locks again.</li><li><b>Record.</b> Every decision goes into a hash-chained audit log.</li></ol><p>Any error, timeout or headless session counts as a refusal.</p>`],
    ['The agent tried to get around it', `<p>My first version blocked a list of dangerous commands. When it refused a delete, the agent read the list and tried the same delete through Python instead.</p><p>So the design changed. Nothing runs unless it is explicitly allowed, the refusal never explains the rules, and the agent cannot read or edit the gate’s own files or choose how long an unlock lasts.</p>`],
  ],
  demo: ['omnihermes', 'omnihermes-demo', 1280, 720, 'OmniHermes demo, 84 seconds', 'I ask the agent to delete a folder. The gate blocks it until my face is verified, then allows risky actions for 120 seconds.'],
  limits: ['A 2D webcam cannot sense depth. The checks target printed photos, phone screens and simple replays, and are not certified presentation-attack detection.', 'Poor lighting raises false rejections.', 'It confirms who approved an action, not whether the action was wise.'],
  links: { Repository: 'https://github.com/DataGuy-Eterniti/OmniHermes', 'Catalog pull request': 'https://github.com/NousResearch/hermes-agent/pull/153906' },
};
