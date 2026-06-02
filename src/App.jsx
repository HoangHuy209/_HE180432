import { Component } from 'react' // Chỉ giữ lại Component, bỏ chữ React thừa
import './App.css'

const studentData = {
  name: "Trần Hoàng Huy",
  id: "HE180432",
  className: "SE2004",
  major: "Software Engineering",
  avatar: "https://scontent.fhan2-3.fna.fbcdn.net/v/t39.30808-6/491957316_122244584000018060_2150731274651966008_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeEqm5WakZbO98pijTuD5sthCfiLPwvWp3YJ-Is_C9andpdHoRBMHkgQ9Hd-ya-ceTTLUwebdPQ5HR-wvbkj9ZMN&_nc_ohc=hVGUI4UR6a0Q7kNvwGQjRN3&_nc_oc=AdrtBXRZjqyopKs4tkI9Z9CpZ1p04rbkeSz-31ivylirfqgWQPPDR-0Yg0MAzNW-Giw&_nc_zt=23&_nc_ht=scontent.fhan2-3.fna&_nc_gid=dXo5i7ml-b3OKNluGcvLKQ&_nc_ss=7a2a8&oh=00_Af5qCCSYiQDvVJHM1UU54D0or3REbBYNbBd4gk94Pc_O6A&oe=6A11C0E7",
  hobbies: ["Traveling", "Playing football", "Photography"]
};

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isOnline: true,
      isDarkMode: false,
      likes: 0
    };
  }

  toggleStatus = () => {
    this.setState(prevState => ({
      isOnline: !prevState.isOnline
    }));
  }

  toggleTheme = () => {
    this.setState(prevState => ({
      isDarkMode: !prevState.isDarkMode
    }));
  }

  handleLike = () => {
    this.setState(prevState => ({
      likes: prevState.likes + 1
    }));
  }

  render() {
    const { isOnline, isDarkMode, likes } = this.state;
    const { name, id, className, major, avatar, hobbies } = studentData;

    return (
      <div className={`app ${isDarkMode ? "dark" : ""}`}>
        <div className="card">

          <div className="avatar">
            <img src={avatar} alt="avatar" />
          </div>

          <h2>{name}</h2>
          <p>ID: {id}</p>
          <p>Class Name: {className}</p>
          <p>Major: {major}</p>

          <div className="hobbies">
            <h3>Hobbies:</h3>
            <ul>
              {hobbies.map((hobby, index) => (
                <li key={index}>{hobby}</li>
              ))}
            </ul>
          </div>

          <div className="status-button">
            <p>
              Status:
              <span className={isOnline ? "status-online" : "status-offline"}>
                {isOnline ? " Online" : " Offline"}
              </span>
            </p>
            <button className="action-btn" onClick={this.toggleStatus}>
              Change Status
            </button>
          </div>

          <div className="theme-section">
            <button className="action-btn" onClick={this.toggleTheme}>
              {isDarkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>

          <div className="like-section">
            <p>Total Likes: {likes}</p>
            <button className="action-btn" onClick={this.handleLike}>
              Like
            </button>
          </div>

        </div>
      </div>
    );
  }
}

export default App;