import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";

export const GithubButton = () => {
  return (
    <a
      href="https://github.com/LukeFinch125" // replace with your GitHub username
      target="_blank" // open in new tab
      rel="noopener noreferrer" // security best practice
      className="inline-block"
    >
      <Button>
        <Avatar>
          <AvatarImage
            src="/github-logo-png_seeklogo-304612.png"
            className="h-8 w-8 pt-[2px]"
          />
        </Avatar>
        <div className="flex text-sm pl-[5px] justify-center items-center">
          My Github
        </div>
      </Button>
    </a>
  );
};
