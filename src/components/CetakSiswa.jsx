import React, { useEffect } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getMe } from '../features/authSlice';
const CetakSiswa = () => {
    const dataSiswa = JSON.parse(localStorage.getItem('dataSiswa'));
    useEffect(() => {
           window.print();
       }, []);
       const dispatch = useDispatch();
       const navigate = useNavigate();
       const {isError} = useSelector(state => state.auth);
   
       useEffect(()=>{
           dispatch(getMe());
       },[dispatch]);
       useEffect(()=>{
           if(isError){
               navigate("/");
           }
       },[isError,navigate]);
     return (
       <div>
           <table className='table is-striped is-fullwidth'>
             <thead>
               <tr>
                 <th>No</th>
                 <th>Nama Siswa</th>
                 <th>Nomor Induk</th>
                 <th>Kelas</th>
                 <th>Tanggal Lahir</th>
                 <th>Alamat</th>
               </tr>
             </thead>
             <tbody>
             {dataSiswa.map((siswa, index) => (
                 <tr key={index}>
                   <td>{index + 1}</td>
                   <td>{siswa.nama}</td>
                   <td>{siswa.nomor_induk}</td>
                   <td>{siswa.kelas}</td>
                   <td>{siswa.tgl_lahir}</td>
                    <td>{siswa.alamat}</td>
                   </tr>
               ))}
             </tbody>
           </table>
       </div>
   
     )
}

export default CetakSiswa