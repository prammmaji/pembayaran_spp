import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux/es/hooks/useSelector';
import { useNavigate, useParams } from 'react-router-dom';

const FormAddPembayaran = () => {
  const [idTagihan, setidTagihan] = useState('1');
  const [tahunAjaran,setTahunAjaran] = useState('');
  const [valid,setValid] = useState(false)
  const [namaTagihan, setNamaTagihan] = useState('');
  const [nominalTagihan, setNominalTagihan] = useState(0);
  const [msg, setMsg] = useState('');
  const [kelas,setKelas] = useState('');
  const {id} = useParams()
  const {user} = useSelector((state) => state.auth)
  const navigate = useNavigate();
  

  const [token,setToken] = useState('')
  useEffect(() => {
    const fetchTagihanData = async () => {
      
      try {
        const res = await axios.get(`https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/tagihan/${id}`);
        const tagihanData = res.data;

        if (tagihanData) {
          setTahunAjaran(tagihanData.tahun_ajaran);
          setNamaTagihan(tagihanData.nama_tagihan);
          setNominalTagihan(tagihanData.nominal);
        }

      } catch (error) {
        console.log(error);
      }
      setidTagihan(id)
    };

    fetchTagihanData();
  }, []);

  const cekdata = async () => {
    try {
      const res = await axios.get(`https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/siswa`)
      console.log(res)
      
      if(res.data === null){
        alert('Silahkan isi Data Diri terlebih dahulu')
        navigate('/siswa/profile/datadiri');
      }
      else{
        setKelas(res.data.kelas)
        setValid(true)
        proses();
      }
    } catch (error) {
      console.log(error);
      if (error.response) {
        setMsg(error.response.data.msg);
      }
    }
    console.log(kelas)
  }

  const proses = async () => {
    console.log(kelas)
    
    const cek = await axios.get(`https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/cekBayar/${id}`)
      if(cek.data === null){
    try {
      const data = {
        nominal: nominalTagihan,
        nama_tagihan: namaTagihan,
        kelas: kelas,
      };
      const res = await axios.post('https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/pembayaran/midtrans', data);
      setToken(res.data.token);
    } catch (error) {
      console.log(error);
      if (error.response) {
        setMsg(error.response.data.msg);
      }
    }
    } else{
      alert('Anda sudah membayar tagihan ini')
      navigate('/pembayaran');
    }
  };
  
  useEffect(() => {
    if (token) {
      window.snap.pay(token, {
        onSuccess: function (result) {
          try {
            axios.post('https://1481-2a09-bac5-3a23-1cc8-00-2de-5.ngrok-free.app/pembayaran', {
             tagihanId: idTagihan,

           });
           navigate('/pembayaran');
         } catch (error) {
           console.log(error);
           if (error.response) {
             setMsg(error.response.data.msg);
           }
         }
          localStorage.setItem('Pembayaran', JSON.stringify(result));
          setToken('');
        
        },
        onPending: function (result) {
          localStorage.setItem('Pembayaran', JSON.stringify(result));
          setToken('');
        },
        onError: function (result) {
          console.log('error');
          console.log(result);
          setToken('');
        },
        onClose: function () {
          console.log('customer closed the popup without finishing the payment');
          setToken('');
        },
        
      });
    }
  }, [token]);

  useEffect(() => {
    if(valid===true) {

    
    const midtransUrl = "https://app.midtrans.com/snap/snap.js";
    let scriptTag = document.createElement("script");
      scriptTag.src = midtransUrl

      const midtransClientKey = "Mid-client-aiSu9Ij2VRXvGihd"
      scriptTag.setAttribute("data-client-key", midtransClientKey)

      document.body.appendChild(scriptTag)
      return () => {
        document.body.removeChild(scriptTag)
      }
    }
  }, [])
  return (
    <div>
      <h1 className='title'>Pembayaran</h1>
      <h2 className='subtitle'>Tambah Pembayaran</h2>
      <div className='card card-is-shadowless' style={{ marginRight:'500px' }}>
        <div className='card-content' style={{ display: 'flex'}}>
          <div className='content' style={{marginLeft:'205px'}}>
            
              <p className='has-text-centered'>{msg}</p>
              <div className='content'>
              <div className='subtitle' style={{fontWeight: 'bold'}}>Detail Tagihan</div>
              <div>
                
                <label className='label'>Nama tagihan : <span >{namaTagihan} {tahunAjaran}</span></label>
                <label className='label'>Nominal tagihan : <span>Rp.{nominalTagihan.toLocaleString()}</span></label>
                <label className='label'>Metode Pembayaran :</label>
                <label className='label'>- BANK BCA ( Virtual Account ) </label>
                <label className='label'>- BANK BNI ( Virtual Account ) </label>
                <label className='label'>- BANK MANDIRI ( Virtual Account )</label>
                <label className='label'>- BANK BRI ( Virtual Account )</label>
                <label className='label'>A.N SMP MUH 2 JATINOM</label>
              </div>
          </div>
              <div className='field mt-5'>
                <button className='button is-success is-fullwidth' onClick={cekdata}>Bayar</button>
              </div>
            
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default FormAddPembayaran;