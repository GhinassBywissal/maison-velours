import { config } from './config.js';
import { attachSequence } from './sequence.js';
import { attachAudio } from './audio.js';

const { animation, product } = config;
const ritual = document.querySelector('.ritual');
const heading = document.querySelector('#chapter');
const transcript = document.querySelector('.transcript');
const action = document.querySelector('#stage-action');
const counter = document.querySelector('.chapter-number');
const progressBar = document.querySelector('.progress');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const chapters = animation.chapters;
let currentChapter = -1;

document.title = config.brand + ' | The Peony Ritual';
document.querySelectorAll('[data-brand]').forEach((element) => element.textContent = config.brand);
document.querySelector('#product-name').textContent = product.name;
document.querySelector('#description').textContent = product.description;
document.querySelector('#poster').src = animation.frameUrl(1);
const productImage = document.querySelector('#product-image');
productImage.src = animation.frameUrl(animation.frames);
productImage.alt = product.imageAlt;
productImage.width = animation.width;
productImage.height = animation.height;

if (product.shopUrl) {
  const purchase = document.querySelector('#purchase');
  purchase.href = product.shopUrl;
  purchase.hidden = false;
}

for (const chapter of chapters) {
  const item = document.createElement('li');
  item.textContent = chapter.text;
  transcript.append(item);
}
heading.setAttribute('aria-hidden', 'true');
const accessibleTitle = document.createElement('h1');
accessibleTitle.className = 'visually-hidden';
accessibleTitle.textContent = chapters[0].text;
heading.before(accessibleTitle);

function showStory(visible, progress) {
  const lastChapter = chapters.length - 1;
  const index = chapters.findLastIndex((chapter) => chapter.at <= visible);
  if (index !== currentChapter) {
    heading.textContent = chapters[index].text;
    action.textContent = index === lastChapter ? 'Shop Now' : 'Discover the cream';
    action.href = index === lastChapter && product.shopUrl ? product.shopUrl : '#product';
    counter.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(chapters.length).padStart(2, '0');
    currentChapter = index;
  }
  const fade = 0.035;
  const fadeIn = index === 0 ? 1 : (visible - chapters[index].at) / fade;
  const fadeOut = index === lastChapter ? 1 : (chapters[index + 1].at - visible) / fade;
  const opacity = motion.matches ? 1 : Math.max(0, Math.min(1, fadeIn, fadeOut));
  heading.style.opacity = opacity;
  progressBar.style.setProperty('--progress', progress);
}

showStory(0, 0);
attachSequence(ritual, animation, showStory);
attachAudio(document.querySelector('.sound'), config.audio);
