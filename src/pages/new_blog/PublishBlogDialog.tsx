import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useState, useEffect } from "react";
import { Editor } from '@tiptap/react';
import * as React from 'react';
import { getCategoryList } from "@/services/api";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { Category } from "@/types";
import { logout } from "@/redux/slices/authSlice";

interface PublishBlogDialogComponent {
  textContent: Editor | null;
}

function PublishBlogDialog({ textContent }: PublishBlogDialogComponent) {
  const [selectedOption, setSelectedOption] = useState<string>('General');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedOption(event.target.value);
  }

  const dispatch = useDispatch<AppDispatch>();
  const authToken = useSelector((state: RootState) => state.auth.token);
  const [categoryData, setCategoryData] = useState<Category[]>(
    []);


  const fetchCategoryList = async () => {
    try {
      const response = await getCategoryList(authToken);
      if (response?.status === 200 || response?.status === 201) {
        setCategoryData(response.data);
      }
    }
    catch (error: unknown) {
      if (error instanceof Error) {
        if (error.message.includes("401")) {
          dispatch(logout());
        } else {
          console.log("Something Went Wrong");
        }
      }
    }
  }

  useEffect(() => {
    fetchCategoryList();
  }, []);


  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(selectedOption);
    const key = categoryData.find((label) => label.name === selectedOption)?.id
    console.log(key);
    console.log(textContent?.getHTML());

  }
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className='blog-note-btn'>Publish</button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle style={{ marginBottom: '1rem', color: '#156d12' }}>Greetings!</DialogTitle>
          <DialogDescription>
            Thank you for writing a blog on <span style={{ color: '#156d12' }}>Inkspot</span>. Please select a category from the options below for your blog so readers can easily understand what your story is about.
          </DialogDescription>
        </DialogHeader>
        <div className="grid">
          <form onSubmit={handleSubmit}>
            <div className="category-opt">
              <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                {
                  categoryData.length > 0 && categoryData.map((data) => (
                    <label key={data.id}>
                      <input type="radio" value={data.name} checked={selectedOption === data.name} onChange={handleChange} />
                      {data.name}
                    </label>
                  ))
                }
              </div>
              <DialogFooter>
                <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Publish Now</button>
              </DialogFooter>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export const PublishBlogDialogBox = React.memo(PublishBlogDialog);
