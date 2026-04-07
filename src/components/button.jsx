export default function Button({children, link}){
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="bg-gray-700 text-white hover:bg-sky-500 p-2  rounded-lg text-center shadow-lg cursor-pointer">
      {children}
    </a>
  )
}