import React, { useEffect } from 'react';
import { useDispatch,useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getMe } from '../features/authSlice';
const CetakPembayaran = () => {
    const dataPembayaran = JSON.parse(localStorage.getItem('dataPembayaran'));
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
              <th>Nama Tagihan</th>
              <th>Tahun Ajaran</th>
              <th>Nominal</th>
              <th>Tanggal Pembayaran</th>
            </tr>
          </thead>
          <tbody>
          {dataPembayaran.map((pembayaran, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{pembayaran.nama}</td>
                <td>{pembayaran.nomor_induk}</td>
                <td>{pembayaran.kelas}</td>
                <td>{pembayaran.tagihanNama}</td>
                <td>{pembayaran.tahun_ajaran}</td>
                <td>{pembayaran.nominal}</td>
                <td>{pembayaran.tgl_pembayaran}</td>
                </tr>
            ))}
          </tbody>
        </table>
    </div>

  )
}

export default CetakPembayaran