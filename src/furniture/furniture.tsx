import NavBar from "./components/NavBar.tsx";
import Hero from "./components/hero.tsx";
import Team from "./components/Team/team.tsx";
import ExplorePage from './components/Explore/explore'
import Footer from "./components/Footer/footer"

const Furniture = () => {
    return (
        <div>
            <NavBar/>
            <Hero/>
            <Team/>
            <ExplorePage/>
            <Footer/>
        </div>
    );
};

export default Furniture;