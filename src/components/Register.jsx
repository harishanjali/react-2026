import { useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const Register = ()=>{
    let uname = useRef()
    let password = useRef()
    let email  = useRef()
    let navigate = useNavigate()
    let userRegister = ()=>{
        let login_url='http://127.0.0.1:8000/api/register/'
        let login_data = {
            "username":uname.current.value,
            "password":password.current.value,
            "email":email.current.value
        }
        axios.post(login_url,login_data).then((res)=>{
            console.log(res)
            navigate('/view')
        }).catch((err)=>{
            console.log(login_data)
            console.log(err)
        })
    }
    return(
        <div className="container py-5 login-form">
            <h3 className='text-underline'>USER REGISTRATION FORM</h3>
            <div className="mb-4">
                <label className="form-label fw-semibold">
                    Username
                </label>

                <div className="input-group">
                        <span className="input-group-text">
                            <i className='bi bi-user'></i>
                        </span>
                    <input
                        type='text'
                        ref={uname}
                        name='uname'
                        placeholder='Enter username'
                        className="form-control shadow-sm rounded-end"
                    />

                </div>
            </div>
            <div className="mb-4">
                <label className="form-label fw-semibold">
                    Password
                </label>

                <div className="input-group">
                        <span className="input-group-text">
                            <i className='bi bi-user'></i>
                        </span>
                    <input
                        type='password'
                        ref={password}
                        name='uname'
                        placeholder='Enter password'
                        className="form-control shadow-sm rounded-end"
                    />

                </div>
            </div>
            <div className="mb-4">
                <label className="form-label fw-semibold">
                    Email
                </label>

                <div className="input-group">
                        <span className="input-group-text">
                            <i className='bi bi-user'></i>
                        </span>
                    <input
                        type='email'
                        ref={email}
                        name='email'
                        placeholder='Enter email'
                        className="form-control shadow-sm rounded-end"
                    />

                </div>
            </div>
        <button
            className="btn btn-primary w-100 py-2 mt-2" type="button"
            onClick={userRegister}
        >
            Login
        </button>

    </div>
    );
}

export default Register