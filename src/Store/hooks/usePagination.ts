import { useState } from "react";
import type { Post } from "../Servises/Api";

   
   export const usePagination = (data: Post[], itemsPerPage: number) => {
     const [currentPage, setCurrentPage] = useState(1);

        const totalPages = Math.ceil(data.length / itemsPerPage);
        const currentData = data.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
        const goToPage = (page: number) => {
            if (page < 1 || page > totalPages) return;
            setCurrentPage(page);
        };
        return { currentData, currentPage, totalPages, goToPage };
    };  
