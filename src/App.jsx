import {HomePage} from "./pages/HomePage/HomePage.jsx";
import {LocationPage} from "./pages/HomePage/LocationPage.jsx";
import {CharacterPage} from "./pages/HomePage/CharacterPage.jsx";
import {EpisodePage} from "./pages/HomePage/EpisodePage.jsx";
import {Header} from "./common/components/Header/Header.jsx";
import {Route, Routes} from "react-router";

function App() {
    return (
        <div>
            <Header/>
            <Routes>
                <Route path="/" element={<HomePage/>}/>
                <Route path="/characters" element={<CharacterPage/>}/>
                <Route path="/locations" element={<LocationPage/>}/>
                <Route path="/episodes" element={<EpisodePage/>}/>
            </Routes>


        </div>
    )
}

export default App