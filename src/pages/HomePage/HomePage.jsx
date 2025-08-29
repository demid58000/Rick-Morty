import {NavLink, Route} from "react-router";
import {LocationPage} from "./LocationPage.jsx";
import {EpisodePage} from "./EpisodePage.jsx";

export const HomePage = () => {
    return (
        <div>
            <h1>The Rick and Morty</h1>
            <div>
                <nav><NavLink to={"/characters"}>Characters</NavLink>
                    <NavLink to={"/locations"}>Locations</NavLink>
                    <NavLink to={"/episodes"}>Episodes</NavLink>
                </nav>

            </div>
        </div>

    )
}

