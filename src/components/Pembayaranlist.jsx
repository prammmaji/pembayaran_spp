import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

const Pembayaranlist = () => {
  const [pembayaranList, setPembayaranList] = useState([]);
  const [search, setSearch] = useState('');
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
  };

  useEffect(() => {
    
    getPembayaranList();

  }, []);

  const getPembayaranList = async () => {
    const response = await axios.get('https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/pembayaran');
    setPembayaranList(response.data);
  }

  const deletePembayaran = async (pembayaranId) => {
    await axios.delete(`https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/pembayaran/${pembayaranId}`);
    getPembayaranList();
  }

  const handleSearch = (event) => {
    setSearch(event.target.value);
  };

  const filteredPembayaranList = pembayaranList.filter((pembayaran) => {
    const lowercaseSearch = search.toLowerCase() || '';
    const namaSiswa = pembayaran.user.nama.toLowerCase() || '';
    const nomorInduk = pembayaran.user?.siswa?.nomor_induk?.toString().toLowerCase() || '';
    const kelas = pembayaran.user.siswa.kelas.toLowerCase() || '';
    const namaTagihan = pembayaran.tagihan.nama_tagihan.toLowerCase() || '';
    
    return (
      namaSiswa.includes(lowercaseSearch) ||
      nomorInduk.includes(lowercaseSearch) ||
      kelas.includes(lowercaseSearch) ||
      namaTagihan.includes(lowercaseSearch)
    );
  });



  return (
    <div>
      <h1 className='title'>Pembayaran</h1>
      <h2 className='subtitle'>List Pembayaran</h2>
      <Link to='/pembayaran' className='button is-primary mb-5'>List Semua Pembayaran</Link>
      {user && user.role === "admin" && (
        <button className="button is-primary ml-5" onClick={openModal}>
          List Siswa Belum Bayar
        </button>
      )}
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
      <div className='field'>
        <div className='control'>
          <input
            className='input'
            type='text'
            value={search}
            onChange={handleSearch}
            placeholder='Cari...'
          />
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
            <th>Tanggal Pembayaran</th>
            <th>Status Pembayaran</th>
            {user && user.role === "admin" && (
            <th>Action</th>
            )}
          </tr>
        </thead>
        <tbody>
        {filteredPembayaranList.map((pembayaran, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{pembayaran.user.nama}</td>
              <td>{pembayaran.user.siswa?.nomor_induk}</td>
              <td>{pembayaran.user.siswa?.kelas}</td>
              <td>{pembayaran.tagihan.nama_tagihan} {pembayaran.tagihan.tahun_ajaran}</td>
              <td>{pembayaran.tagihan.nominal}</td>
              <td>{pembayaran.tgl_pembayaran}</td>
              
              <td>{pembayaran.status_pembayaran}</td>
              {user && user.role === "admin" && (
              <td>
                <button onClick={()=> deletePembayaran(pembayaran.uuid)} className='button is-small is-danger'>Hapus</button>
              </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Pembayaranlist;