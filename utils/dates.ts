type NowFunction = () => number;

type FormattedDateOptions = {
  year?: 'numeric' | '2-digit';
  month?: 'numeric' | '2-digit' | 'narrow' | 'short' | 'long';
  day?: 'numeric' | '2-digit';
  hour?: 'numeric' | '2-digit';
  minute?: 'numeric' | '2-digit';
  second?: 'numeric' | '2-digit';
};

type FormattedDateNowFunction = (options?: FormattedDateOptions) => string;

export const now: NowFunction = () => {
  return Date.now();
}

export const formattedDateNow: FormattedDateNowFunction = (options = {}) => {
  const now = new Date();
  const defaultOptions: FormattedDateOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric'
  };

  const mergedOptions = { ...defaultOptions, ...options };

  return now.toLocaleDateString('en-US', mergedOptions)
    .toLowerCase()
    .replace(/ /g, '-')
    .replace(/_/g, '-')
    .replace(/,/g, '');
}
