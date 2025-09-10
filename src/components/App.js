import React, { Component } from "react";
import "../styles/App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      renderBall: false,
      posi: 0,
      ballPosition: { left: "0px" },
    };
    this.renderChoice = this.renderBallOrButton.bind(this);
    this.buttonClickHandler = this.buttonClickHandler.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
  }

  // When Start button is clicked
  buttonClickHandler() {
    this.setState({ renderBall: true });
  }

  // Renders either button or ball
  renderBallOrButton() {
    if (this.state.renderBall) {
      return (
        <div
          className="ball"
          style={{ ...this.state.ballPosition, position: "absolute" }}
        ></div>
      );
    } else {
      return (
        <button className="start" onClick={this.buttonClickHandler}>
          Start
        </button>
      );
    }
  }

  // When component is mounted, bind key event
  componentDidMount() {
    document.addEventListener("keydown", this.handleKeyDown);
  }

  // Cleanup (good practice)
  componentWillUnmount() {
    document.removeEventListener("keydown", this.handleKeyDown);
  }

  // Handle Right Arrow key press
  handleKeyDown(event) {
    if (event.keyCode === 39 && this.state.renderBall) {
      const newPos = this.state.posi + 5;
      this.setState({
        posi: newPos,
        ballPosition: { left: `${newPos}px` },
      });
    }
  }

  render() {
    return <div className="playground">{this.renderChoice()}</div>;
  }
}

export default App;
