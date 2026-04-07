import Button from "./components/button"

export default function App(){
  return (
    <div className="bg-gray-900 h-screen flex items-center justify-center">
      <div className="bg-gray-800 rounded-lg p-4 flex flex-col items-center justify-center space-y-6" >
        <div className="">
          <img src="./imges/avatar-jessica.jpeg" alt=""  className="rounded-full size-20 flex "/>
        </div>
        <div className="space-y-2">
          <p className="text-white font-bold">Marwan Mohamed</p>
          <p className="text-green-300 font-semibold"> kigali rawnda , sudan</p>
        </div>
        <p className="text-white"> "software engineering and frontend developer."</p>
        <div className=" flex flex-col space-y-4 w-full">
          <Button link="https://github.com/">GitHub</Button>
          <Button link={"https://motion.dev/" }>frontend mentror</Button>
          <Button>instagram</Button>
          <Button>linkend</Button>
          <Button>twitter</Button>
        </div>
      </div>
    </div>
  )
}