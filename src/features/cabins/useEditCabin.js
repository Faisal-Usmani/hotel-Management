import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditCabin } from "../../services/apiCabins";
import toast from "react-hot-toast";
export function useEditCabin()
{
    const queryClient=useQueryClient();

    const{mutate:editCabin,isLoading:isEditing}=useMutation({
     mutationFn:createEditCabin,
     onSuccess:()=>{
      toast.success("cabin has been Editing")
      queryClient.invalidateQueries({
      queryKey:["cabin"]});
    //   reset()
     },
     onError:(err)=>toast.error(err.message)
   })

   
  return{isEditing,editCabin}
}