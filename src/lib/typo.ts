/** Typographie française : espace fine insécable avant ? ! : ; » et après «. */
export function fr(text: string) {
  return text.replace(/ ([?!:;»])/g, "\u202f$1").replace(/« /g, "«\u202f");
}
