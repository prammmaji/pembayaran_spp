import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
const ListBelumBayar = () => {
    const [pembayaranList, setPembayaranList] = useState([]);
    const [tagihanNama, setTagihanNama] = useState([]);
    const [nominal,setNominal] = useState('')
    const {id} = useParams()
    const { user } = useSelector((state) => state.auth);
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState(1);
    const [tagihanList,setTagihanList] = useState([])
    const navigate = useNavigate();
    const openModal = async () => {
        try {
        const response = await axios.get('https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/tagihan/all');
        setTagihanList(response.data);
        } catch (error) {
        console.log('Error:', error);
        }
        setIsModalOpen(true)
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    const handleSelectChange = (event) => {
        setSelectedOption(event.target.value);
    };

    const handleSubmit = () => {
        // Lakukan tindakan yang diinginkan dengan opsi yang dipilih
        console.log('Opsi yang dipilih:', selectedOption);
        // Tutup dialog modal
        closeModal();
        navigate(`/pembayaran/belumbayar/${selectedOption}`)
        window.location.reload();
    };
        useEffect(() => {
        getPembayaranList();
        getTagihanList();
        }, []);
    
    const getPembayaranList = async () => {
      const response = await axios.get(`https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/belumBayar/${id}`);
      setPembayaranList(response.data);
    } 
    const getTagihanList = async () => {
        const response = await axios.get(`https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/tagihan/${id}`);
        setTagihanNama(response.data.nama_tagihan);
        setNominal(response.data.nominal);
    }
        
    
  
    return (
      <div>
        <h1 className='title'>Pembayaran</h1>
        <h2 className='subtitle'>List Belum Bayar</h2>
        <Link to='/pembayaran' className='button is-primary mb-5'>List Semua Pembayaran</Link>
        <button className="button is-primary ml-5" onClick={openModal}>
        Pilih Tagihan
        </button>
        <div className={`modal ${isModalOpen ? 'is-active' : ''}`}>
            <div className="modal-background" onClick={closeModal}></div>
            <div className="modal-card">
            <header className="modal-card-head">
                <p className="modal-card-title">Tagihan Pembayaran </p>
                <button
                className="delete"
                aria-label="close"
                onClick={closeModal}
                ></button>
            </header>
            <section className="modal-card-body">
                <div className="field">
                <label className="label">Pilih Tagihan Pembayaran</label>
                <div className="control">
                    <div className="select is-fullwidth">
                    <select value={selectedOption} onChange={handleSelectChange}>
                        {tagihanList && tagihanList.map((tagihan, index) => (
                        <option value={tagihan.id} key={index}>
                            {tagihan.nama_tagihan} {tagihan.tahun_ajaran}
                        </option>
                        ))}
                    </select>
                    </div>
                </div>
                </div>
            </section>
            <footer className="modal-card-foot">
                <button className="button" onClick={closeModal}>
                Tutup
                </button>
                <button className="button is-primary" onClick={handleSubmit}>
                Simpan
                </button>
            </footer>
            </div>
        </div>
        <table className='table is-striped is-fullwidth'>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Siswa</th>
              <th>Nomor Induk</th>
              <th>Kelas</th>
              <th>Nama Tagihan</th>
              <th>Nominal</th>
            </tr>
          </thead>
          <tbody>
          {pembayaranList.map((pembayaran, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{pembayaran.nama}</td>
                <td>{pembayaran.nomor_induk}</td>
                <td>{pembayaran.kelas}</td>
                <td>{tagihanNama}</td>
                <td>{nominal}</td>
                </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
}

export default ListBelumBayar