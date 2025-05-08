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
import { getCategoryList, saveNewBlogPost } from "@/services/api";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { BlogPost, Category } from "@/types";
import { logout } from "@/redux/slices/authSlice";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface PublishBlogDialogComponent {
  textContent: Editor | null;
}

function PublishBlogDialog({ textContent }: PublishBlogDialogComponent) {
  const [selectedOption, setSelectedOption] = useState<string>('General');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedOption(event.target.value);
  }

  const navigate = useNavigate();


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


  const handleSubmit =  async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const categoryId = categoryData.find((label) => label.name === selectedOption)?.id
    const doc = textContent?.getJSON();
    const firstNode = doc?.content?.[0];
    const blogTitle = firstNode?.content?.[0].text;
    const blogContent = textContent?.getHTML();

    const data: BlogPost  = {
      category_id: categoryId ?? 0,
      content: blogContent ?? "",
      title: blogTitle ?? "",
      status: 1
    }

    try{
      const response = await saveNewBlogPost(authToken, data);
      if(response?.status === 200 || response?.status === 201){
        navigate("/dashboard");
        toast.success("Blog published successfully!");

      }
    }catch(error: unknown){
      if(error instanceof Error){
        if(error.message.includes("401")){
          dispatch(logout());
        }else{
          toast.error("Something Went Wrong!");
        }
      }
    }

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
