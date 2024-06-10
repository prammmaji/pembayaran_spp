import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
const Laporan = () => {
    const [tagihanOpsi, setTagihanOpsi] = useState('');
    const [tagihanList, setTagihanList] = useState('');
    const [kelasOpsi, setKelasOpsi] = useState('');
    const [pembayaaranList, setPembayaranList] = useState([]);
    const [kelasList, setKelasList] = useState([]);
    const navigate = useNavigate();

const printPage = async (e) => {
    e.preventDefault();
    try {
    const res = await axios.get('https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/cetak/pembayaran', {
        params: {
        kelas: kelasOpsi,
        tagihan: tagihanOpsi
        }
    });
    setPembayaranList(res.data);
    localStorage.setItem('dataPembayaran', JSON.stringify(res.data));
    } catch (error) {
    console.log('Error:', error);
    }
    
    navigate('/cetak/pembayaran');
};
useEffect(()=>{
    const listTagihan = async () => {
    try {
    const response = await axios.get('https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/tagihan/all');
    setTagihanList(response.data);
    } catch (error) {
    console.log('Error:', error);
    }
  };
  const listSiswa = async () => {
    try {
    const response = await axios.get('https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/getkelas');
    setKelasList(response.data);
    } catch (error) {
    console.log('Error:', error);
    }
  };
  listSiswa();
  listTagihan();

}, []);
  
  return (
    <div>
      <h1 className='title'>Laporan </h1>
      <h2 className='subtitle'>Cetak Laporan Pembayaran</h2>
      <Link to={`#`} className='button is-small is-info mr-2'>Laporan Pembayaran</Link>
      <Link to={`siswa`} className='button is-small is-info mr-2 mb-2'>Laporan Data Siswa</Link>
    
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
                <div className="field">
                <label className="label">Pilih Jenis Tagihan </label>
                    <div className="control">
                        <div className="select is-fullwidth">
                        <select value={tagihanOpsi} onChange={(e) => setTagihanOpsi(e.target.value)}>
                        <option value="">Semua Tagihan</option>
                            {tagihanList && tagihanList.map((tagihan, index) => (
                                
                            <option value={tagihan.id} key={index}>
                                {tagihan.nama_tagihan} {tagihan.tahun_ajaran}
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

export default Laporan