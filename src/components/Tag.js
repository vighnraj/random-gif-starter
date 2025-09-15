import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Spinner from './Spinner';
import useGif from '../hooks/useGif';


const API_KEY = process.env.REACT_APP_GIPHY_API_KEY



const Tag = () => {
  const [tag, setTag] = useState('');



const {loading, fetchData, gif} = useGif(tag)

function clickHandler(){
fetchData(tag);
}



  return (
    <div className='w-1/2  bg-blue-300 rounded-lg border border-black flex flex-col items-center gap-y-5 mt-[15px] '>
      <h1 className='text-2xl mt-[15px] underline uppercase font-bold'>Random {tag} Gifs</h1>
      {
        loading ? (<Spinner/>) : ( <img src={gif} width="450" height="200"/>)
      }
      <input
      type='search'
      className='w-10/12 text-lg py-1 px-2 rounded-lg mb-[10px] text-center'
      onChange={(event)=>setTag(event.target.value)}
      value={tag}
      />
      <button className='w-10/12 bg-blue-500 text-lg py-1 rounded-lg mb-[15px]' onClick={clickHandler}>Genrate</button>
    </div>
  );
}

export default Tag;

