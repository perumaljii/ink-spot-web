import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from "react";
import { Editor } from '@tiptap/react';
import * as React from 'react';

interface PublishBlogDialogComponent{
  textContent: Editor | null;
}

function PublishBlogDialog({textContent}: PublishBlogDialogComponent) {
  const [selectedOption, setSelectedOption] = useState<string>('General');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedOption(event.target.value);
  }

  const categories = ['General', 'Lifestyle', 'Technology', 'Health & Fitness', 'Business', 'Travel'];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(selectedOption)
    console.log(typeof textContent);
    console.log(textContent?.getHTML());

  }
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className='blog-note-btn'>Publish</button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle style={{marginBottom: '1rem', color: '#156d12'}}>Greetings!</DialogTitle>
          <DialogDescription>
            Thank you for writing a blog on <span style={{color: '#156d12'}}>Inkspot</span>. Please select a category from the options below for your blog so readers can easily understand what your story is about.
          </DialogDescription>
        </DialogHeader>
        <div className="grid">
          <form onSubmit={handleSubmit}>
            <div className="category-opt">
              <div style={{textAlign: 'center', marginBottom: '1rem'}}>
              {
                categories.map((l, index) => (
                  <label key={index}>
                  <input type="radio" value= {l} checked={selectedOption === l} onChange={handleChange}/>
                  {l}
                </label>
                )) 
              }
              </div>
              <DialogFooter>
                  <button type="submit" className="btn-primary" style={{marginTop: '1rem'}}>Publish Now</button>
              </DialogFooter>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export const PublishBlogDialogBox = React.memo(PublishBlogDialog);
