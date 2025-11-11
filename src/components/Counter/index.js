import { Component } from "react"
import "./index.css"

class Counter extends Component{
    state={count:0}

    onIncement=()=>{
        this.setState(prevState=>({
            count:prevState.count + 1
        }))
    }

    onDecrement=()=>{
        this.setState(prevState=>({
            count:prevState.count - 1
        }))
    }

    render(){
        const {count}=this.state
        return(
            <div className="counter-container">
                <h1 className="counter-heading">Counter</h1>
                <p className="counter-value">{count}</p>
                <div className="buttons-container">
                    <button className="counter-button" type="button" onClick={this.onDecrement}>Decrease</button>
                    <button className="counter-button" type="button" onClick={this.onIncement}>Increase</button>
                </div>
            </div>
        )
    }
}

export default Counter