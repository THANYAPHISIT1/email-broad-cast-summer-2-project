import { CKEditor } from "@ckeditor/ckeditor5-react";
import {
  ClassicEditor,
  Essentials,
  Autoformat,
  Bold,
  Italic,
  BlockQuote,
  Heading,
  Link,
  List,
  Indent,
  Paragraph,
  Table,
  TableToolbar,
  MediaEmbed,
  PasteFromOffice,
  TextTransformation,
} from "ckeditor5";
import "ckeditor5/ckeditor5.css";

// Same toolbar as the old classic build, minus image upload, which had no upload adapter.
const editorConfig = {
  licenseKey: "GPL",
  plugins: [
    Essentials,
    Autoformat,
    Bold,
    Italic,
    BlockQuote,
    Heading,
    Link,
    List,
    Indent,
    Paragraph,
    Table,
    TableToolbar,
    MediaEmbed,
    PasteFromOffice,
    TextTransformation,
  ],
  toolbar: [
    "undo", "redo", "|",
    "heading", "|",
    "bold", "italic", "link", "bulletedList", "numberedList", "|",
    "outdent", "indent", "|",
    "blockQuote", "insertTable", "mediaEmbed",
  ],
  table: { contentToolbar: ["tableColumn", "tableRow", "mergeTableCells"] },
};

const Editor = ({ defaultContent, onDataChange }) => {
  const handleDataChange = (event, editor) => {
    onDataChange(editor.getData());
  };

  return (
    <div className="ml-64">
      <CKEditor
        editor={ClassicEditor}
        config={editorConfig}
        data={defaultContent}
        onChange={handleDataChange}
      />
    </div>
  );
};

export default Editor;
