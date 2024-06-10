import React,{useEffect} from 'react'
import Layout from './Layout'
import ListBelumBayar from '../components/ListBelumBayar';
import { useDispatch,useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getMe } from '../features/authSlice';
const BelumBayar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {isSucess,isError,user,message} = useSelector(state => state.auth);

    useEffect(()=>{
        dispatch(getMe());
    },[dispatch]);
    useEffect(()=>{
      if(isError){
          navigate("/");
          alert(message)
      }
      
  },[isError,user,navigate]);

  return (
    <div>
        <Layout>
            <ListBelumBayar/>
        </Layout>
    </div>
  )

}

export default BelumBayar