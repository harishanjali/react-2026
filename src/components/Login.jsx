import { useRef,useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Spinner from './spinner';
import { useAuth } from '../context/Authcontext';
const Login = ()=>{
    let [loading,setLoad]=useState(false)
    let uname = useRef()
    let password = useRef()
    let navigate = useNavigate()
    const {login,token} = useAuth()
    if(token){
        navigate('/')
    }
    let userLogin = ()=>{
        setLoad(true)
        let login_url='http://127.0.0.1:8000/api/login/'
        let login_data = {
            "username":uname.current.value,
            "password":password.current.value
        }
        axios.post(login_url,login_data).then((res)=>{
            setLoad(false)
            login(res.data.access)
            console.log(res)
            navigate('/view')
        }).catch((err)=>{
            console.log(err)
        })
    }
    return(
        <>
        {loading && <Spinner/>}
        <div className="container py-5 login-form">
            <h3 className='text-underline'>LOGIN FORM</h3>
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
        <button
            className="btn btn-primary w-100 py-2 mt-2" type="button"
            onClick={userLogin}
        >
            Login
        </button>

    </div>
    </>
    );
}

export default Login