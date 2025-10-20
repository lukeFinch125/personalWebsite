import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";

export const LinkedinButton = () => {
  return (
    <a
      href="https://www.linkedin.com/in/luke-finch-403b6328a/" // replace with your GitHub username
      target="_blank" // open in new tab
      rel="noopener noreferrer" // security best practice
      className="inline-block"
    >
      <Button className="" 
      >
        <Avatar>
          <AvatarImage
            src="/linkedin-logo.png"
            className="h-8 w-8 pt-[2px]"
          />
        </Avatar>
        <div className="flex text-sm pl-[2px] justify-center items-center">
          My LinkedIn
        </div>
      </Button>
    </a>
  );
};