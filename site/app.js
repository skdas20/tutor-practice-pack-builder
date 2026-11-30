import { $, download } from './shared.js';
import { parseExercises, formatPack } from './model.js';

let pack;
const buttons = [$('student'), $('key'), $('print')];

function invalidate() {
  pack = undefined;
  buttons.forEach((button) => { button.disabled = true; });
  $('worksheet').textContent = 'Build the pack to preview the student copy.';
}
$('entries').addEventListener('input', invalidate);
$('title').addEventListener('input', invalidate);
$('sample').addEventListener('click', () => {
  $('title').value = 'Geometry warm-up';
  $('entries').value = [
    'What is an acute angle? | Compare it to a square corner. | An angle less than 90 degrees.',
    'How many sides does a hexagon have? | Think of the cells in a honeycomb. | Six.',
    'Find the perimeter of a square with a side of 4 cm. | Add four equal side lengths. | 16 cm.',
  ].join('\n');
  invalidate();
});
$('build').addEventListener('click', () => {
  try {
    const items = parseExercises($('entries').value);
    const title = $('title').value.trim() || 'Practice pack';
    const heading = document.createElement('h3');
    heading.textContent = title;
    const list = document.createElement('ol');
    for (const {question, hint} of items) {
      const item = document.createElement('li');
      item.textContent = question;
      if (hint) {
        const details = document.createElement('details');
        const summary = document.createElement('summary');
        summary.textContent = 'Hint';
        const text = document.createElement('p');
        text.textContent = hint;
        details.append(summary, text);
        item.append(details);
      }
      list.append(item);
    }
    $('worksheet').replaceChildren(heading, list);
    pack = {title, items};
    buttons.forEach((button) => { button.disabled = false; });
    $('status').textContent = `${items.length} exercises ready. Review the worksheet before sharing.`;
  } catch (error) {
    invalidate();
    $('status').textContent = error.message;
  }
});
for (const [id, key] of [['student',false],['key',true]]) {
  $(id).addEventListener('click', () => {
    if (!pack) return;
    download(key ? 'answer-key.md' : 'worksheet.md', formatPack(pack.title, pack.items, key, $('show-credit').checked));
  });
}
$('print').addEventListener('click', () => window.print());
