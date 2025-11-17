import React, { useState } from 'react'
import "./First.css"

const First = () => {
  const [first, setFirst] = useState("")
  const [last, setLast] = useState("")
  const [email, setEmail] = useState("")
  const [contact, setContact] = useState("")
  const [gender, setGender] = useState("")
  const [subject, setSubject] = useState({
    english: true,
    maths: false,
    physics: false
  })
  const [resume, setResume] = useState("")
  const [url, setUrl] = useState()
  const [selectoption, setSelectoption] = useState("")
  const [about, setabout] = useState("")

  const handlesubmit = (e) => {
    e.preventDefault()
    console.log(
      first, last,
      email,
      contact,
      gender,
      selectoption,
      subject,
      resume,
      url,
      about
    )
  }

  const handlesubjectchange = (sub) => {
    setSubjects((prev) => ({
      ...prev, [sub]: !prev[sub]
    }))
  }
  const handlereset = () => {
    setFirst("")
    setLast("")
    setEmail("")
    setContact("")
    setGender("male")
    setSubject({
      english: true,
      maths: false,
      physics: false
    })
    setResume("")
    setUrl("")
    setSelectoption("")
    setabout("")
  }

  return (
    <div className='App'>
      <h1>
        Form in react</h1>
      <fieldset>
        <form action="#">
          <label htmlFor="first">FirstName: </label>
          <input type="text" name='firstname' id='firstname' value={first} onChange={(e) => setFirst(e.target.value)} placeholder='Enter your firstname' /> <br />

          <label htmlFor="first">LastName: </label>
          <input type="text" name='lastname' id='lastname' value={last} onChange={(e) => setLast(e.target.value)} placeholder='Enter your lastname' /> <br />

          <label htmlFor="email">Email: </label>
          <input type="email" name='email' id='email' value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Enter your Email' /> <br />

          <label for="tel">Contact: </label>
          <input type="tel " name='contact' id='contact' value={contact} onChange={(e) => setContact(e.target.value)} placeholder='Enter your Contact' /> <br />

          <label for="gender">Gender: </label>
          <input
            type="radio"
            name="gender"
            value="male"
            id="male"
            checked={gender === "male"}
            onChange={(e) =>
              setGender(e.target.value)
            }
          />  Male
          <input
            type="radio"
            name="gender"
            value="female"
            id="female"
            checked={gender === "female"}
            onChange={(e) =>
              setGender(e.target.value)
            }
          />
          Female
          <input
            type="radio"
            name="gender"
            value="other"
            id="other"
            checked={gender === "other"}
            onChange={(e) =>
              setGender(e.target.value)
            }
          />
          others <br />

          <label htmlFor="lang">Your best Subject </label>
          <input type="checkbox" name='lang' id='english' checked={subject.english === true} onChange={(e) => handlesubjectchange("english")} /> English
          <input type="checkbox" name='lang' id='maths' checked={subject.maths === true} onChange={(e) => handlesubjectchange("maths")} />Maths
          <input type="checkbox" name='lang' id='physics' checked={subject.physics === true} onChange={(e) => handlesubjectchange("physics")} />Physics <br />

          <label for="file">Upload Resume*</label>
          <input
            type="file"
            name="file"
            id="file"
            onChange={(e) =>
              setResume(e.target.files[0])
            }
            placeholder="Enter Upload File"
            required
          /> <br />
          <label for="url">Enter URL*</label>
          <input
            type="url"
            name="url"
            id="url"
            onChange={(e) =>
              setUrl(e.target.value)
            }
            placeholder="Enter url"
            required
          /> <br />
          <textarea
            name="about"
            id="about"
            cols="30"
            rows="10"
            onChange={(e) =>
              setAbout(e.target.value)
            }
            placeholder="About your self"
            required
          ></textarea>
          <br />
          <button
            type="reset"
            value="reset"
            onClick={() => handlereset()}
          >
            Reset
          </button>
          <button
            type="submit"
            value="Submit"
            onClick={(e) => handlesubmit(e)}
          >
            Submit
          </button>

        </form>
      </fieldset>
    </div>
  )
}

export default First
