import { Link } from "react-router-dom"; //it is used for navigation or routing
import { useState} from "react"; //it is used for state management
import axios from "axios"; //it is used to access the API

const Signup = () => {
    // initialize the variables
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState ("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");

    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState("");


    // an arrow function to submit user data
    const submit = async (e) => {
        e.preventDefault(); //prevent default JS actions e.g submit

        // update the state of the app to be loading
        setLoading("Please wait as we upload the data")

        try {
            // let the user enter their details
            // update the user details using the hooks
            // create an object called Formdata()
            const data = new FormData();
            data.append('username', username);
            data.append('email', email);
            data.append('passwd', password);
            data.append('phone', phone);

            // post the data to the API
            //CREATE AN OBJECT TO STORE THE API details 
            const response = await axios.post("https://joykuria.alwaysdata.net/api/signup", data);

            //set the state  to be loading
            setLoading("Success")

            //clear the input fields
            setUsername("");
            setEmail("");
            setPassword("");
            setPhone("");

        }catch (error){
            console.log("An error occurred");
            alert("An error occured");

            }
        
        };
        
    


    return (
       <div className="row justify-content-center mt-4">
            <div className="col-md-6 card shadow p-4">
                <h2>Signup</h2>
                <form onSubmit={submit}>

                    {loading}
                    <input 
                    type="text" 
                    className="form-control" 
                    value = {username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter Username.." 
                    required/>

                    <br />

                    <input 
                    type="email" 
                    className="form-control" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Email.." 
                    required/>

                    <br />

                    <input 
                    type="password" 
                    className="form-control"
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter Password.." 
                    required/>

                      <br />

                    <input 
                    type="text" 
                    className="form-control" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter Phone Number.." 
                    required/>

                      <br />

                    <button type="submit" className="btn btn-primary">Create account</button>


                </form>

                Already have an account? <Link to='/sigin'>Sign in</Link>

            </div>

        </div>
    )
};


export default Signup;