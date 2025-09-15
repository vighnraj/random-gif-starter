import Random from "./components/Random"
import Tag from './components/Tag'

export default function App() {
  return( 
  
  <div className="w-full flex flex-col background overflow-hidden relative items-center">
    <h1 className="bg-white rounded-lg text-black w-11/12 text-center mt-[40px] m px-10 py-2 text-4xl font-bold">Random Gigs</h1>
    <div className="flex flex-col w-full items-center gap-y-10 mt-[30px]">
      <Random />
      <Tag/>
    </div>
  </div>


  );
}
