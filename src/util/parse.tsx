// "one colored:word more" becomes text with <span class="highlight">word</span> in it
export const parseAboutUs = (text: string) =>
  text.replace(/\s+/g, " ").trim().split(/colored:(\S+)/).map((part, i) => i % 2 ? <span key={i} className="highlight">{part}</span> : part)
