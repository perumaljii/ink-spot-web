import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRotateLeft, faArrowRotateRight, faCode, faList} from '@fortawesome/free-solid-svg-icons';
import { useEffect, useState } from 'react';
import {PublishBlogDialogBox} from './PublishBlogDialog';

const BlogEditor: React.FC = () => {

  const [showPreview, setShowPreview] = useState<boolean>(false);
  const editor = useEditor({
    extensions: [StarterKit],
    content: '<h3>Untitled story</h3>',
  });

  useEffect(()=>{
    if(editor){
      editor.commands.focus('end');
    }
  },[editor]);

  return (
      showPreview ? (<>
      <div className="rounded-md max-w-3xl ml-auto mt-5">
        <button className='blog-note-btn' onClick={()=> setShowPreview(prev => !prev)}>Edit</button>
        <PublishBlogDialogBox textContent={editor}/>
      </div>
      <div
        className="p-4 rounded-md max-w-3xl mx-auto mt-2"
        dangerouslySetInnerHTML={{ __html: editor?.getHTML() || '' }}
      /> </>) :
      (
        <div className="p-4 border rounded-md max-w-3xl mx-auto mt-5">
          <div className="mb-4 p-1 rounded-md" style={{backgroundColor: '#f2f2f2'}}>
            <button onClick={() =>editor?.chain().focus().toggleBold().run()} className={`text-editor-head ${editor?.isActive('bold') ? 'text-edit-active-btn' : ''}`}>B</button>
            <button onClick={() => editor?.chain().focus().toggleItalic().run()} className={`text-editor-head ${editor?.isActive('italic') ? 'text-edit-active-btn' : ''}`} style={{fontStyle:'italic'}}>I</button>
            <button onClick={() => editor?.chain().focus().toggleCode().run() } className={`text-editor-head ${editor?.isActive('code') ? 'text-edit-active-btn' : ''}`}><FontAwesomeIcon icon={faCode} /></button>
            <button onClick={() => editor?.chain().focus().toggleCodeBlock().run()} className={`text-editor-head ${editor?.isActive('codeBlock') ? 'text-edit-active-btn' : ''}`}>Code Block</button>
            <button onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()} className={`text-editor-head ${editor?.isActive('heading', {level: 1}) ? 'text-edit-active-btn' : ''}`}>H1</button>
            <button onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()} className={`text-editor-head ${editor?.isActive('heading', {level: 2}) ? 'text-edit-active-btn' : ''}`}>H2</button>
            <button onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()} className={`text-editor-head ${editor?.isActive('heading', {level: 3}) ? 'text-edit-active-btn' : ''}`}>H3</button>
            <button onClick={() => editor?.chain().focus().toggleHeading({ level: 4 }).run()} className={`text-editor-head ${editor?.isActive('heading', {level: 4}) ? 'text-edit-active-btn' : ''}`}>H4</button>
            <button onClick={() => editor?.chain().focus().toggleHeading({ level: 5 }).run()} className={`text-editor-head ${editor?.isActive('heading', {level: 5}) ? 'text-edit-active-btn' : ''}`}>H5</button>
            <button onClick={() => editor?.chain().focus().toggleHeading({ level: 6 }).run()} className={`text-editor-head ${editor?.isActive('heading', {level: 6}) ? 'text-edit-active-btn' : ''}`}>H6</button>
            <button onClick={() => editor?.chain().focus().toggleBulletList().run()} className='text-editor-head'><FontAwesomeIcon icon={faList} /></button>
            <button onClick={() => editor?.chain().focus().undo().run()} className='text-editor-head'><FontAwesomeIcon icon={faRotateLeft} /></button>
            <button onClick={() => editor?.chain().focus().redo().run()} className='text-editor-head'><FontAwesomeIcon icon={faArrowRotateRight} /></button>
            <button className='blog-note-btn' onClick={()=> setShowPreview(prev => !prev)}>Preview</button>
            <PublishBlogDialogBox textContent={editor}/>
          </div>
          <EditorContent editor={editor}/>
        </div>
      )
  );
};

export default BlogEditor;