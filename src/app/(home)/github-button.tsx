import { Avatar, AvatarImage } from "@radix-ui/react-avatar"

export const GithubButton = () => {

    return (
        <div className="bg-gray-300 h-[30px] w-[90px] flex">
            <Avatar>
                <AvatarImage src="/github-logo-png_seeklogo-304612.png" className="size-8"/>
            </Avatar>
            <div className="text-">
                My Github
            </div>
        </div>
    )
}