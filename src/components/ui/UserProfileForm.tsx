import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {Popover,PopoverContent,PopoverTrigger} from "@/components/ui/popover"
 

const UserProfileForm: React.FC = () => {
  const [date, setDate] = React.useState<Date>()
  return(
    <>
    <div className="user-profile-form">
      <form>
        <div className="user-profile-in-form">
          <label htmlFor="first_name">First Name</label>
          <input type="text" name="first_name"/>
        </div>
        <div className="user-profile-in-form">
          <label htmlFor="last_name">Last Name</label>
          <input type="text" name="last_name"/>
        </div>
        <div className="user-profile-in-form">
          <label htmlFor="email">Email</label>
          <input type="text" name="email"/>
        </div>
        <div className="user-profile-in-form">
          <label htmlFor="dob">Date Of Birth</label>
          <div style={{marginTop: '2rem'}}>
          <Popover>
            <PopoverTrigger asChild>
              <Button
              variant={"outline"}
              className={cn(
                "w-[280px] justify-start text-left font-normal",
                !date && "text-muted-foreground"
              )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar mode="single" selected={date} onSelect={setDate}initialFocus/>
            </PopoverContent>
          </Popover>
          </div>
        </div>
        <div className="user-profile-in-form">
          <label htmlFor="nick_name">Nick Name</label>
          <input type="text" name="nick_name"/>
        </div>
        <div className="user-profile-in-form">
          <button type="submit" className="update-profile-btn">Update Profile</button>
        </div> 
      </form>
    </div>
    </>
  );
}

export default UserProfileForm;