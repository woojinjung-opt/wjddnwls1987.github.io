const section = document.getElementById('beyond-research');
const languages = section.querySelector('.language-switch');
const buttons = languages.querySelectorAll('button');
const translations = section.querySelectorAll('article [lang="en"], article [lang="ko"][hidden]');

for (const button of buttons) {
  button.addEventListener('click', () => {
    for (const choice of buttons) {
      choice.setAttribute('aria-pressed', String(choice === button));
    }
    for (const text of translations) text.hidden = text.lang !== button.lang;
  });
}
languages.hidden = false;

// Keep the play buttons and links usable when video thumbnails are blocked.
for (const image of section.querySelectorAll('.video-preview img')) {
  image.addEventListener('error', () => { image.hidden = true; });
  if (image.complete && !image.naturalWidth) image.hidden = true;
}
