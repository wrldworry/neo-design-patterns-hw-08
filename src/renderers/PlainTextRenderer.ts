import { BaseRenderer } from "./BaseRenderer";

export class PlainTextRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    const underline = "=".repeat(text.length);
    return `${text.toUpperCase()}\n${underline}\n\n`;
  }

  renderParagraph(text: string): string {
    return `${text}\n\n`;
  }

  renderList(items: string[]): string {
    return items.map((item, index) => `${index + 1}. ${item}`).join("\n") + "\n\n";
  }
}