
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import {Textarea} from "../../ui/Textarea";
import { createEditCabin} from "../../services/apiCabins";
import FormRow from "../../ui/FormRow";



function CreateCabinForm({cabinToEdit={}}) {
  const{id:editId,...editValues}=cabinToEdit;
  const isEditSession=Boolean(editId);
  
    const queryClient=useQueryClient();
    const{register,handleSubmit,reset,getValues,formState}=useForm({
      defaultValues:isEditSession?editValues:{}
    });
    const{errors}=formState;
    console.log(errors)

   const{mutate:createCabin,isLoading:isCreating}=useMutation({
     mutationFn:createCabin,
     onSuccess:()=>{
      toast.success("New cabin has been Created")
      queryClient.invalidateQueries({
      queryKey:["cabin"]});
      reset()
     },
     onError:(err)=>toast.error(err.message)
   });

    const{mutate:editCabin,isLoading:isEditing}=useMutation({
     mutationFn:({newCabinData,id})=>createEditCabin(newCabinData,id),
     onSuccess:()=>{
      toast.success("cabin has been Edited")
      queryClient.invalidateQueries({
      queryKey:["cabin"]});
      reset()
     },
     onError:(err)=>toast.error(err.message)
   })

    const isWorking=isCreating || isEditing;

  

  
  function onSubmit(data){
    // console.log(data)
    
    const image=typeof data.image==='string'?data.image:data.image[0]
    if(isEditSession)
    {
      editCabin({newCabinData:{...data,image},id:editId});
    }
    else{
      createCabin({...data,image:data.image[0]})
    }
   //mutate({...data,image:data.image[0]});
  }
  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormRow label="Cabin name" error={errors?.name?.message}>
        <Input type="text" id="name" {...register("name",{
          required:"This field is required",})}/>
      </FormRow>

      <FormRow label="Maximum capacity" error={errors?.maxCapacity?.message}>
        <Input type="number" id="maxCapacity" {...register("maxCapacity",
          {
            required:"This field is required",
            min:{
              value:1,
              message:"Maximum Capacity should be atleast 1"
            }
          }
        )}/>
      </FormRow>

      <FormRow  label="Regular price" error={errors?.regularPrice?.message}>
        <Input type="number" id="regularPrice" {...register("regularPrice",
          {
            required:"This field is required",
            min:{
              value:1,
              message:"Regular price should be atleast 1"
            }
          }
        )}/>
      </FormRow>

      <FormRow  label="Discount" error={errors?.discount?.message}>
        <Input type="number" id="discount" defaultValue={0} {...register("discount",
          {
             required:"This field is required",
              validate: (value) => {
                        const regularPrice = Number(getValues("regularPrice"));
                        const discount = Number(value);

                        if (discount > regularPrice) {
                          return "Discount should be less than regular price";
                        }

        return true;
      }
          }
          )}/>
      </FormRow>

      <FormRow  label="Description for website" error={errors?.description?.message}>
        <Textarea type="number" id="description" defaultValue="" {...register("description")}/>
      </FormRow>

      <FormRow  label="Cabin photo" >
        <FileInput id="image" accept="image/*"  type="file" {...register("image")}/>
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button variation="secondary" type="reset">
          Cancel
        </Button>
        <Button disabled={isCreating}>{isEditSession?"Edit Cabin":"Add cabin"}</Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
