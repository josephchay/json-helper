export const now = () => {
  return Date.now();
}

export const formattedDateNow = () => {
  const now = new Date();
  const options = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric'
  };

  return now.toLocaleDateString('en-US', options)
    .toLowerCase()
    .replace(/ /g, '-')
    .replace(/_/g, '-')
    .replace(/,/g, '');
}
