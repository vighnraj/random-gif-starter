import useGif from '../hooks/useGif';
import Spinner from './Spinner';
import Tag from './Tag';


const API_KEY = process.env.REACT_APP_GIPHY_API_KEY



const Random = () => {

const {gif, loading, fetchData} = useGif()
function clickHandler(){
fetchData();
}

  return (
    <div className='w-1/2  bg-green-400 rounded-lg border border-black flex flex-col items-center gap-y-5 mt-[15px] '>
      <h1 className='text-2xl mt-[15px] underline uppercase font-bold'>a Random Gifs</h1>
      {
        loading ? (<Spinner/>) : ( <img src={gif} width="450" height="200"/>)
      }
      <button className='w-10/12 bg-blue-500 text-lg py-1 rounded-lg mb-[15px]' onClick={clickHandler}>Genrate</button>
    </div>
  );
}

export default Random;
