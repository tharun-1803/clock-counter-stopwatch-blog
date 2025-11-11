import { Component } from "react"
import "./index.css"

class Clock extends Component{
    state={showClock:false,date:new Date()}

    onToggleClock=()=>{
        this.setState(prevState=>({
            showClock:!prevState.showClock
        }))
    }
    
    componentDidMount(){
        this.timerId=setInterval(this.trick,1000)
    }

    componentWillUnmount(){
        clearInterval(this.timerId)
    }

    trick=()=>{
        this.setState({date:new Date()})
    }

    renderClock(){
        const {date}=this.state
        return(
            <div className="clock-main-container">
                <h1 className="clock-heading">Time</h1>
                <p className="time">{date.toLocaleTimeString()}</p>
            </div>
        )
    }

    render(){
        const {showClock}=this.state
        return(
            <div className="clock-container">
                <button type="button" className="clock-button" onClick={this.onToggleClock}>
                    {showClock ? "Hide Clock" : "Show Clock"}
                </button>
                {showClock && this.renderClock()}
            </div>
        )
    }
}

export default Clock