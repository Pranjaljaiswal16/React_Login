import twitter from "./assets/twitter.png";
import google from "./assets/google.jpg";
import Iphone from "./assets/iphone.jpg";
import "./App.css";

const App = () => {
  return (
    <div className="app">
      <div className="logo-box">
        <img src={twitter} alt="logo" className="logo" />
        <h1>Sign in to Twitter</h1>

        <button>
          <img src={google} alt="logo" className="google" />
          Sign in to Google
        </button>

        <button>
          <img src={Iphone} alt="logo" className="google" />
          Sign in to Iphone
        </button>

        <hr />
        <span>Or</span>

        <form>
          <input type="text" placeholder="Phone  email or Username" />
          <button>Next</button>
        </form>

        <button>Forget Password</button>
        <p>
          Don't Have an Account <a>Sign Up</a>
        </p>
      </div>
    </div>
  );
};

export default App;
