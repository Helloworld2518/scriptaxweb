import { useEffect, useRef, type ClipboardEvent, type MouseEvent } from "react";
import { sanitizeRichText } from "../../utils/sanitizeRichText";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function RichTextEditor({ value, onChange }: Props) {
  const editor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editor.current && editor.current.innerHTML !== value) {
      editor.current.innerHTML = sanitizeRichText(value);
    }
  }, [value]);

  const format = (command: string, commandValue?: string) => {
    editor.current?.focus();
    document.execCommand(command, false, commandValue);
    if (editor.current) onChange(editor.current.innerHTML);
  };

  const pastePlainText = (event: ClipboardEvent<HTMLDivElement>) => {
    event.preventDefault();
    document.execCommand("insertText", false, event.clipboardData.getData("text/plain"));
    if (editor.current) onChange(editor.current.innerHTML);
  };

  const keepEditorSelection = (event: MouseEvent<HTMLButtonElement>) => event.preventDefault();

  return (
    <div className="rich-text-editor">
      <div className="rich-text-editor__toolbar" role="toolbar" aria-label="Text formatting">
        <button type="button" aria-label="Bold" title="Bold" onMouseDown={keepEditorSelection} onClick={() => format("bold")}><strong>B</strong></button>
        <button type="button" aria-label="Italic" title="Italic" onMouseDown={keepEditorSelection} onClick={() => format("italic")}><em>I</em></button>
        <button type="button" aria-label="Underline" title="Underline" onMouseDown={keepEditorSelection} onClick={() => format("underline")}><u>U</u></button>
        <button type="button" aria-label="Paragraph" title="Paragraph" onMouseDown={keepEditorSelection} onClick={() => format("formatBlock", "p")}>Paragraph</button>
      </div>
      <div
        ref={editor}
        className="rich-text-editor__content"
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-label="Blog content"
        aria-multiline="true"
        onInput={(event) => onChange(event.currentTarget.innerHTML)}
        onPaste={pastePlainText}
      />
    </div>
  );
}
