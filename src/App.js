import {BrowserRouter,Route,Routes} from "react-router-dom"
import Header from "./components/Header"
import About from "./components/About"
import Contact from "./components/Contact"
import Projects from "./components/Projects"
import Notfound from "./components/Notfound"
import Clock from "./components/Clock"
import Counter from "./components/Counter"
import Stopwatch from "./components/Stopwatch"

const App=()=>{
    return(
        <BrowserRouter>
            <Header/>
            <Routes>
                <Route exact path="/" element={<Projects/>}/>
                <Route exact path="/about" element={<About/>}/> 
                <Route exact path="/contact" element={<Contact/>}/>
                <Route exact path="/projects/clock" element={<Clock/>}/>
                <Route exact path="/projects/counter" element={<Counter/>}/>
                <Route exact path="/projects/stopwatch" element={<Stopwatch/>}/>
                <Route path="*" element={<Notfound/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default App