import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

const Editor = ({ defaultContent, onDataChange }) => {
  const handleDataChange = (event, editor) => {
    const newData = editor.getData();
    onDataChange(newData); // Pass the editor content to the parent component
  };

  return (
    <div className="ml-64">
      <CKEditor
        editor={ClassicEditor}
        data={defaultContent}
        onChange={handleDataChange}
      />
    </div>
  );
};

export default Editor;

