import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
const LaporanDataSiswa = () => {
  const [kelasOpsi, setKelasOpsi] = useState('');
  const [kelasList, setKelasList] = useState([]);
  const navigate = useNavigate();
  const printPage = async (e) => {
    e.preventDefault();
    try {
    const res = await axios.get('https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/cetak/siswa', {
        params: {
        kelas: kelasOpsi,
        }
    });
    localStorage.setItem('dataSiswa', JSON.stringify(res.data));
    } catch (error) {
    console.log('Error:', error);
    }
    
    navigate('/cetak/siswa');
};
useEffect(()=>{
    const listSiswa = async () => {
    try {
    const response = await axios.get('https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/getkelas');
    setKelasList(response.data);
    } catch (error) {
    console.log('Error:', error);
    }
  };
  listSiswa();

}, []);
  return (
    <div>
    <h1 className='title'>Laporan </h1>
    <h2 className='subtitle'>Cetak Laporan Pembayaran</h2>
    <Link to={`../laporan`} className='button is-small is-info mr-2'>Laporan Pembayaran</Link>
    <Link to={`#`} className='button is-small is-info mr-2 mb-2 '>Laporan Data Siswa</Link>
    <div className='card card-is-shadowless' style={{ marginRight:'500px' }}>
      <div className='card-content' >
        <div className='content' style={{marginLeft:'20px'}}>
          <form onSubmit={printPage}>
            <div className='content'>
            <div className='subtitle' style={{fontWeight: 'bold',textAlign:"center"}}>Detail Laporan</div>
            <div>
            <div className="field">
              <label className="label">Pilih Kelas</label>
                  <div className="control">
                      <div className="select is-fullwidth">
                      <select value={kelasOpsi} onChange={(e) => setKelasOpsi(e.target.value)}>
                          <option value=''> Semua Kelas
                          </option>
                          {kelasList && kelasList.map((kelas, index) => (
                                
                                <option value={kelas.kelas} key={index}>
                                    {kelas.kelas}
                                </option>
                                ))}
                      </select>
                      </div>
                  </div>
              </div>
            </div>
        </div>
            <div className='field mt-5'>
              <button className='button is-success is-fullwidth'>Cetak</button>
            </div>
          </form>
        </div>
        
      </div>
    </div>
  </div>
  )
}

export default LaporanDataSiswa