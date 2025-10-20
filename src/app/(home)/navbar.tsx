import { ContactMe } from "./contact-button"
import { GithubButton } from "./github-button"
import { LinkedinButton } from "./linkedin-button"

export const Navbar = () => {
    return (
        <nav className="flex justify-center pt-2 gap-6">
            <div>
                <ContactMe />
            </div>
            <div>
                <LinkedinButton />
            </div>
            <div>
                <GithubButton />
            </div>
        </nav>
    )
}