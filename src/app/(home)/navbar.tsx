import { GithubButton } from "./github-button"

export const Navbar = () => {
    return (
        <nav className="flex justify-center pt-2 gap-6">
            <div>
                Luke Finch
            </div>
            <div>
                Linkedin
            </div>
            <div>
                <GithubButton />
            </div>
        </nav>
    )
}