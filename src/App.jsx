  import { useState } from 'react'
  import './App.css'

  function App() {

    const [date, setDate] = useState("")
    const [age, setAge] = useState(null)

    const calculateAge = (e) => {
      if (!date) {
        alert("Please Enter your Age");
        return
      }

      const userDate = new Date(date);
      const currentDate = new Date();

      let calculateAge = currentDate.getFullYear() - userDate.getFullYear();
      setAge(calculateAge);
      clearInput()

    }

    const clearInput=()=>{
      setDate('')
    }


    return (
      <div>
        <h1>Age Calculator</h1>

        <input type="date" placeholder='Enter Your Date of Birth'
          value={date}
          onChange={(e) => setDate(e.target.value)} />
        <button onClick={calculateAge}>Calculate</button>

        {age!==null && (
          <div> 
            <h4>Your Age is: {age} Year</h4>
          </div>

        )}
      </div>
    )
  }

  export default App
