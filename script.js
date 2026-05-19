const caButton = document.getElementById('copy-ca');
caButton?.addEventListener('click', async () => {
  const text = caButton.textContent.trim();
  if (text === 'COMING SOON') return;
  await navigator.clipboard.writeText(text);
  caButton.textContent = 'COPIED!';
  setTimeout(() => (caButton.textContent = text), 1200);
});
