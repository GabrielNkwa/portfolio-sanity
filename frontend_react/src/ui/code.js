// Three-letter line badge made from a name: "Fantasy Pro League" -> "FPL", "Highplux" -> "HIG".
export const badgeOf = (name) => {
  if (/\(app\)/i.test(name)) return 'APP';
  const words = name.replace(/\(.*?\)/g, '').replace(/^the\s+/i, '').split(/[\s-]+/).filter(Boolean);
  const code = words.length >= 3 ? words.map((w) => w[0]).join('') : words.join('');
  return code.slice(0, 3).toUpperCase();
};

export const statusOf = (work) => (work.link ? 'Live' : 'Shipped');
