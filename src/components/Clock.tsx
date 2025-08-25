import { Component } from "react";

export default class Clock extends Component {
  // Khai báo state
  state = { time: new Date() };

  // Khai báo biến timer (kiểu dữ liệu là number hoặc NodeJS.Timeout tuỳ môi trường)
  private timer: number | undefined;

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ time: new Date() });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    return (
      <div>
        <h3>Thời gian hiện tại: {this.state.time.toLocaleTimeString()}</h3>
      </div>
    );
  }
}
