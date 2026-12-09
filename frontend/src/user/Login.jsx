import React, { useState } from 'react'
import api from '../../utils/api'


export default function Login() {
  const [userdata, setUserdata] = useState({
    identifier:'',
    password: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("clicked");
    try {
      const { identifier, password } = userdata

      if (!identifier|| !password) {
        alert("Missing fields")
      }
      console.log(userdata);

      const res = await api.post("/user/login", userdata)
      console.log(res);

      alert(`${identifier}, ${res.data.message}`)
    }
    catch (err) {
      console.log(err);
    }

  }

   const handleChange = (event) => {
    setUserdata((currData) => ({
      ...currData,
      [event.target.name]: event.target.value
    }));
  };


  return (
     <form onSubmit={handleSubmit}>
      <div>
        <div>
          <label htmlFor='identifier'>Username/Email</label>
          <input type='text'
            name='identifier'
            placeholder='add your username/email...'
            onChange={handleChange}
            value={userdata.email}
          ></input>
        </div>
        <div>
          <label htmlFor='password'>Password</label>
          <input type='text'
            name='password'
            placeholder='add your password...'
            onChange={handleChange}
            value={userdata.password}
          ></input>
        </div>
        <button type='submit'>Signup</button>
      </div>

    </form>
  )
}
