export function parseExercises(text) {
  const items = [];
  for (const [index, line] of text.split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    const [question, hint, answer, ...extra] = line.split('|').map((part) => part.trim());
    if (!question || !answer || extra.length) {
      throw new Error(`Line ${index + 1}: enter Question | Hint | Answer.`);
    }
    items.push({question, hint, answer});
    if (items.length > 40) throw new Error('Use up to 40 exercises per pack.');
  }
  if (!items.length) throw new Error('Enter at least one exercise.');
  return items;
}

function escape(text) {
  return text.replace(/[\\`*_{}\[\]()#+.!<>]/g,'\\$&');
}

export function formatPack(title, items, answerKey, showCredit) {
  const output = [`# ${escape(title.trim() || 'Practice pack')}${answerKey ? ' — Answer key' : ''}`, ''];
  for (const [i, {question, hint, answer}] of items.entries()) {
    output.push(`${i + 1}. ${escape(question)}`);
    if (answerKey) output.push(`   - Answer: ${escape(answer)}`);
    else if (hint) output.push(`   - Hint: ${escape(hint)}`);
    output.push('');
  }
  if (showCredit) output.push('Built with tutor-practice-pack-builder by skdas20.', '');
  return output.join('\n');
}
