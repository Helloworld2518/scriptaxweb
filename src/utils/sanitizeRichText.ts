const allowedTags = new Set(["B", "BR", "EM", "I", "P", "STRONG", "U"]);

export function sanitizeRichText(html: string) {
  const document = new DOMParser().parseFromString(html, "text/html");

  const cleanNode = (node: Node): Node | null => {
    if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(node.textContent ?? "");
    if (node.nodeType !== Node.ELEMENT_NODE) return null;

    const element = node as HTMLElement;
    const children = Array.from(element.childNodes).map(cleanNode).filter((child): child is Node => child !== null);
    if (!allowedTags.has(element.tagName)) {
      const fragment = document.createDocumentFragment();
      children.forEach((child) => fragment.appendChild(child));
      return fragment;
    }

    const cleanElement = document.createElement(element.tagName.toLowerCase());
    children.forEach((child) => cleanElement.appendChild(child));
    return cleanElement;
  };

  const cleanNodes = Array.from(document.body.childNodes)
    .map(cleanNode)
    .filter((node): node is Node => node !== null);
  document.body.replaceChildren(...cleanNodes);

  return document.body.innerHTML;
}
