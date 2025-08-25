import { Component } from "react";

export default class ProgressForm extends Component {

  state = {
    progress: 0,           
    submittedProgress: 0   
  };

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ progress: Number(event.target.value) });
  };

  // Hàm xử lý khi Submit form
  handleSubmit = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.preventDefault(); 
    this.setState({ submittedProgress: this.state.progress });
  };

  render() {
    return (
      <div>
        <h2>Form Tiến độ</h2>
        <form onSubmit={this.handleSubmit}>
          <label>
            Tiến độ hoàn thành:{" "}
            {this.state.submittedProgress
              ? this.state.submittedProgress + " %"
              : "%"}
          </label>
          <br />

          <input
            type="range"
            min="0"
            max="100"
            value={this.state.progress}
            onChange={this.handleChange}
          />
          <br />

          <button type="submit">Submit</button>
        </form>

        {this.state.submittedProgress > 0 && (
          <p>Tiến độ đã submit: {this.state.submittedProgress} %</p>
        )}
      </div>
    );
  }
}
