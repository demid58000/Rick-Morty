import {NavLink, Route} from "react-router";
import {LocationPage} from "../LocationPage/LocationPage.jsx";
import {EpisodePage} from "../EpisodePage/EpisodePage.jsx";
import s from "./HomePage.module.css"

export const HomePage = () => {
    return (
        <div className={s.mainWrapper}>
            <h1 className={`pageTitle ${s.title}`}>The Rick and Morty</h1>
            <div className={s.linkWrapper}>
                <nav><NavLink to={"/characters"} className={"linkButton"}>Characters</NavLink>
                    <NavLink to={"/locations"} className={"linkButton"}>Locations</NavLink>
                    <NavLink to={"/episodes"} className={"linkButton"}>Episodes</NavLink>
                </nav>

            </div>
        </div>

    )
}

