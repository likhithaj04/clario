import React, { useState } from 'react'
import api from '../../utils/api'

export default function Signup() {
  const [userdata, setUserdata] = useState({
    username: "",
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("clicked");
    try {
      const { username, email, password } = userdata

      if (!username || !email || !password) {
        alert("Missing fields")
      }
      console.log(userdata);

      const res = await api.post("/user/signup", userdata)
      console.log(res);

      alert(`${username}, ${res.data.message}`)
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
          <label htmlFor='username'>UserName</label>
          <input type='text'
            name='username'
            placeholder='add your name...'
            onChange={handleChange}
            value={userdata.username}
          ></input>
        </div>
        <div>
          <label htmlFor='email'>Email</label>
          <input type='text'
            name='email'
            placeholder='add your email...'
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
