import { Component } from "react";

export default class Counter extends Component {
  state = { count: 0 }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prev) => ({
        count: prev.count >= 10 ? 0 : prev.count + 1
      }))
    }, 1000)
  }

  componentWillUnmount() {
    clearInterval(this.timer)
  }

  render() {
    return (
      <div>
        <h3>Giá trị đếm: {this.state.count}</h3>
      </div>
    )
  }
}
