import { ChevronsLeftIcon, ChevronsRightIcon } from "lucide-react"

interface pages{
    currentPage: number;
    totalPages?: number;
    goToPage: (page:number) => void;
}
const Pagination = ({currentPage,goToPage}:pages) => {
    console.log(currentPage);
  return (
     <div className="flex justify-center items-center gap-4 p-4 m-4">
    <button
          onClick={() => goToPage(currentPage-1 )} 
          disabled={currentPage ===1}
          className="cursor-pointer text-gray-600 px-4 py-2 rounded disabled:opacity-50"  >   
   <ChevronsLeftIcon/>
    </button>
        <button
          onClick={() => goToPage(1)} 
        
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"  
        >   
      {currentPage}  
        </button>
        <button
          onClick={() => goToPage(currentPage+1 )} 
     
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"  
        >   
      {currentPage+1}  
        </button>
            <button
          onClick={() => goToPage(currentPage+2 )} 
     
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"  
        >   
      {currentPage+2}  
        </button>
   <button
          onClick={() => goToPage(currentPage+1 )} 
         
          className="cursor-pointer text-gray-600 px-4 py-2 rounded disabled:opacity-50"  >   
   <ChevronsRightIcon/>
    </button>
         </ div>
  )
}

export default Pagination;
