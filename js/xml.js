import { getRules } from './ui.js';

export function generateXml() {
    const rules = getRules();
    const xmlOutput = document.getElementById('xmlOutput');

    if (rules.length === 0) {
        xmlOutput.value = "<!-- Add some color rules first! -->";
        return;
    }

    // Convert hex color to Decent Sampler's format (RRGGBB without #)
    const formatColor = (hex) => hex.replace('#', '');

    const groupsXml = rules.map(rule => `
    <group>
      <keyRange start="${rule.startNote}" end="${rule.endNote}" color="${formatColor(rule.color)}" />
    </group>`).join('');

    const fullXml = `<DecentSampler>
  <groups>${groupsXml}
  </groups>
</DecentSampler>`;

    xmlOutput.value = fullXml;
    copyToClipboard(fullXml);
}

function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            console.log('XML copied to clipboard!');
            // You could add a small notification to the user here.
        }).catch(err => {
            console.error('Failed to copy XML: ', err);
        });
    } else {
        // Fallback for older browsers
        const textArea = document.getElementById('xmlOutput');
        textArea.select();
        document.execCommand('copy');
        console.log('XML copied to clipboard (fallback).');
    }
}