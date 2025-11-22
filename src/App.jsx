import { useState } from "react";
import Header from "./components/Header.jsx";
import UserCards from "./components/UserCards.jsx";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = { name, email, password };

    setUsers([...users, user]);

    setName("");
    setEmail("");
    setPassword("");

    console.log(users);
  };

  return (
    <>
      <Header name={"Reynan"} course={"BSIT"} />
      <div className=" mt-22 m-10 p-10 rounded-lg shadow-lg shadow-gray-400 bg-blue-200 ">
        <form
          onSubmit={handleSubmit}
          className="flex  p-5 m-5 gap-5 justify-center align-center"
        >
          <label className="font-bold ">Name:</label>
          <input
            type="text"
            name="Name"
            className="border-1 rounded-md  p-2"
            onChange={(e) => setName(e.target.value)}
          />

          <label className="font-bold ">Email:</label>
          <input
            type="text"
            name="Email"
            className="border-1 rounded-md  p-2"
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="font-bold ">Password:</label>
          <input
            type="text"
            name="Password"
            className="border-1 rounded-md  p-2"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="bg-blue-400 p-5 rounded-2xl ">
            Save
          </button>
        </form>
      </div>

      <UserCards users={users} />
    </>
  );
}

export default App;
