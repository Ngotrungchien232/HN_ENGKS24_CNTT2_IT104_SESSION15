import { Component } from "react";

export default class BirthdayForm extends Component {

  state = {
    birthday: "",         
    submittedBirthday: ""  
  };


  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ birthday: event.target.value });
  };


  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.setState({ submittedBirthday: this.state.birthday });
  };

  render() {
    return (
      <div>
        <h2>Form Nhập Ngày Sinh</h2>
        <form onSubmit={this.handleSubmit}>
          <label>
            Ngày sinh:{" "}
            <input
              type="date"
              value={this.state.birthday}
              onChange={this.handleChange}
            />
          </label>
          <br />
          <button type="submit">Submit</button>
        </form>

        {/* Hiển thị sau khi submit */}
        {this.state.submittedBirthday && (
          <p>Ngày sinh: {this.state.submittedBirthday}</p>
        )}
      </div>
    );
  }
}
