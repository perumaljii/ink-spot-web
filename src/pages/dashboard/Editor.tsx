import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRotateLeft, faArrowRotateRight, faCode, faList } from '@fortawesome/free-solid-svg-icons'

const BlogEditor: React.FC = () => {
  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p>Hello Start writing your blog...</p>',
  });


  return (
    <div className="p-4 border rounded-md max-w-3xl mx-auto mt-5">
      <div></div>
       <div className="mb-4 p-1 rounded-md" style={{backgroundColor: '#f2f2f2'}}>
        <button onClick={() =>editor?.chain().focus().toggleBold().run()} className='text-editor-head'>B</button>
        <button onClick={() => editor?.chain().focus().toggleItalic().run()} className='text-editor-head' style={{fontStyle:'italic'}}>I</button>
        <button onClick={() => editor?.chain().focus().toggleCode().run() } className='text-editor-head'><FontAwesomeIcon icon={faCode} /></button>
        <button onClick={() => editor?.chain().focus().toggleCodeBlock().run()} className='text-editor-head'>Code Block</button>
        <button onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()} className='text-editor-head'>H1</button>
        <button onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()} className='text-editor-head'>H2</button>
        <button onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()} className='text-editor-head'>H3</button>
        <button onClick={() => editor?.chain().focus().toggleHeading({ level: 4 }).run()} className='text-editor-head'>H4</button>
        <button onClick={() => editor?.chain().focus().toggleHeading({ level: 5 }).run()} className='text-editor-head'>H5</button>
        <button onClick={() => editor?.chain().focus().toggleHeading({ level: 6 }).run()} className='text-editor-head'>H6</button>
        <button onClick={() => editor?.chain().focus().toggleBulletList().run()} className='text-editor-head'><FontAwesomeIcon icon={faList} /></button>
        <button onClick={() => editor?.chain().focus().undo().run()} className='text-editor-head'><FontAwesomeIcon icon={faRotateLeft} /></button>
        <button onClick={() => editor?.chain().focus().redo().run()} className='text-editor-head'><FontAwesomeIcon icon={faArrowRotateRight} /></button>
        <button className='blog-note-btn'>Preview</button>
        <button className='blog-note-btn'>Publish</button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
};

export default BlogEditor;