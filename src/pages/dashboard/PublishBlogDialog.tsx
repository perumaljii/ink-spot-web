import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from "react"

export function PublishBlogDialog() {
  const [selectedOption, setSelectedOption] = useState<string>('General');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedOption(event.target.value);
  }

  const categories = ['General', 'Lifestyle', 'Technology', 'Health & Fitness', 'Business', 'Travel'];

  const handleSubmit = () => {
    console.log(selectedOption)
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
              {
                categories.map((l, index) => (
                  <label>
                  <input type="radio" value= {l} checked={selectedOption === l} onChange={handleChange} key = {index}/>
                  {l}
                </label>
                )) 
              }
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
