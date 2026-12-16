export type Copy = Record<string, string | boolean>;

export function editor(values: Copy) {
  function text(key: string, fallback: string) {
    const value = values[key];
    return typeof value === "string" && value.trim() ? value : fallback;
  }
  function link(key: string, fallback: string) {
    const value = text(key, fallback);
    return /^(https:\/\/[^/]|\/(?!\/)|#)/.test(value) && !/[\s\\]/.test(value) ? value : fallback;
  }
  const show = (key: string) => values["show." + key] !== false;
  return { text, link, show };
}

export function questions(values: Copy, defaults: { question: string; answer: string }[]) {
  const { text, show } = editor(values);
  return defaults.flatMap((item, i) =>
    show("faq." + i)
      ? [
          {
            question: text("faq.question" + i, item.question),
            answer: text("faq.answer" + i, item.answer),
          },
        ]
      : [],
  );
}
