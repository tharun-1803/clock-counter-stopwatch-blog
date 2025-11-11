import {Link} from "react-router-dom"
import "./index.css"

const Projects=()=>{
    return(
        <div className="projects-container">
            <ul className="project-list-container">
                <li className="list-item-container">
                    <Link to="/projects/clock" className="list-item-link">
                        <img src="https://i.pinimg.com/1200x/d5/16/cc/d516cc563d9548990fb8b3837f0224d7.jpg" alt="clock" className="list-image"/>
                        <h1 className="list-item-heading">Time</h1>
                        <p className="list-item-description">
                            It displays the current time in real-time, updating every second using the `setInterval` method. Users can toggle between showing and hiding the clock with a single button, providing an interactive experience. The app manages its state efficiently to control both time updates and visibility. It demonstrates important React concepts such as lifecycle methods, conditional rendering, state management, and component cleanup for smooth performance.
                        </p>
                    </Link>
                </li>
                <li className="list-item-container" >
                    <Link to="/projects/counter" className="list-item-link">
                        <img src="https://i.pinimg.com/1200x/6e/de/99/6ede994750e981608ecbebbcfaa78299.jpg" alt="counter" className="list-image"/>
                        <h1 className="list-item-heading">Counter</h1>
                        <p className="list-item-description">
                            It allows users to increase or decrease a displayed count value by clicking on the respective buttons. The application manages its data using React’s state management through the `setState` method, ensuring real-time updates to the user interface. It effectively demonstrates the core concepts of state handling and event-driven functionality in React, making it an ideal beginner-friendly project for understanding component-based UI development.
                        </p>
                    </Link>
                </li>
                <li className="list-item-container" >
                    <Link  to="/projects/stopwatch" className="list-item-link">
                        <img src="https://i.pinimg.com/736x/39/97/43/39974342a5e9b5b421f075149694dcef.jpg" alt="stop-watch" className="list-image"/>
                        <h1 className="list-item-heading">Stop Watch</h1>
                        <p className="list-item-description">
                            It allows users to start, stop, and reset the timer with dedicated buttons. The timer updates every second using the 'setInterval' method and displays time in a formatted minutes:seconds format. The component effectively manages its state with 'setState' and ensures proper cleanup with 'componentWillUnmount'. This project demonstrates key React concepts such as lifecycle methods, state management, and event handling in an interactive interface.
                        </p>
                    </Link>
                </li>
            </ul>
        </div>
    )
}

export default Projects