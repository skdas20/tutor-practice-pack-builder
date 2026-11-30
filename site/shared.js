export const $ = (id) => document.getElementById(id);
export const asText = (value) => value.trim().replace(/\r?\n/g, ' ').replace(/[\\`*_{}\[\]()#+.!<>|]/g, '\\$&');
export function download(name, content) {
  const url = URL.createObjectURL(new Blob([content], { type: 'text/markdown;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
$('show-credit').addEventListener('change', () => { $('credit').hidden = !$('show-credit').checked; });
