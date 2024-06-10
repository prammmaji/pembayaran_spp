import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const FormEditUser = () => {
  const [nama,setNama] = useState('');
  const [email,setEmail] = useState('');
  const [password,setpassword] = useState('');
  const [confPassword,setConfPassword] = useState('');
  const [role,setRole] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();
  const {id} = useParams()
  const [uuid,setUuid] = useState('')
  useEffect(()=>{
    const getUserByID = async () => {
      try {
        const response = await axios.get(`https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/users/${id}`);
        setUuid(response.data.uuid);
        setNama(response.data.nama);
        setEmail(response.data.email);
        setRole(response.data.role);
        
      } catch (error) {
        if (error.response) {
        setMsg(error.response.data.msg)
        console.log(id);
      }
      }
    }
    getUserByID()
  },[id])

  const updateUser = async (e) => {
    e.preventDefault();
    const data = {
      nama,
      email,
      password,
      confPassword,
    };
    try {
      const res = await axios.patch(`https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/users/${uuid}`, data);
      setMsg(res.data.msg);
      alert(res.data.msg);
      navigate('/users');
    } catch (error) {
      if (error.response) {
        setMsg(error.response.data.msg);
      }
    }
  };

  return (
    <div>
        <h1 className='title'>Users</h1>
    <h2 className='subtitle'>Edit User</h2>
    <div className="card card-is-shadowless">
        <div className="card-content">
            <div className="content">
            <form onSubmit={updateUser}>
            <p className='has-text-centered'>{msg}</p>
            <div className="field">
                      <label className='label'>Nama Lengkap</label>
                      <div className="control">
                        <input type="text" className='input' value={nama} onChange={(e) => setNama(e.target.value)} placeholder='Email' />
                      </div>
                    </div>
                    <div className="field">
                      <label className='label'>Email</label>
                      <div className="control">
                        <input type="text" className='input' value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' />
                      </div>
                    </div>
                    <div className="field">
                      <label className='label'>Passsword</label>
                      <div className="control">
                        <input type="password" className='input' onChange={(e) => setpassword(e.target.value)} placeholder='********' />
                      </div>
                    </div>
                    <div className="field">
                      <label className='label'>Confirm Passsword</label>
                      <div className="control">
                        <input type="password" className='input' onChange={(e) => setConfPassword(e.target.value)} placeholder='********' />
                      </div>
                    </div>
                    <div className="field">
                      <label className='label'>Role</label>
                      <div className="control">
                        <div className="select is-fullwidth">
                            <select value={role} disabled>
                                <option value="admin">Admin</option>
                                <option value="siswa">Siswa</option>
                            </select>
                        </div>
                      </div>
                    </div>
                    <div className="field mt-5">
                      <button className="button is-success is-fullwidth">Update</button>
                    </div>
                  </form>
            </div>
        </div>
        </div>
    
    </div>
  )
}

export default FormEditUser