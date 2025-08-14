
import { useForm } from "react-hook-form";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import {Textarea} from "../../ui/Textarea";
import FormRow from "../../ui/FormRow";
import { useCreateCabin } from "./useCreateCabin";
import { useEditCabin } from "./useEditCabin";



function CreateCabinForm({cabinToEdit={},onCloseModal}) {
  
  const{id:editId,...editValues}=cabinToEdit;
  const isEditSession=Boolean(editId);
   const{register,handleSubmit,reset,getValues,formState}=useForm({
      defaultValues:isEditSession?editValues:{}
    });
    const{errors}=formState;
    const{isCreating,createCabin}=useCreateCabin();
      const{isEditing,editCabin}=useEditCabin();
    const isWorking=isCreating || isEditing
 
    
  function onSubmit(data){
    // console.log(data)
   //mutate({...data,image:data.image[0]});

     const image=typeof data.image==='string'?data.image:data.image[0]
    if(isEditSession)
    {
      editCabin(
        {newCabinData:{...data,image},id:editId},
        {onSuccess:(data)=>
          {
            console.log(data);
            reset();
            onCloseModal?.()
          }

        }
      );
    }
    else{
      createCabin(
        {newCabinData:{...data,image:image}},
        {onSuccess:(data)=>
          {
            console.log(data);
            reset();
            onCloseModal?.()
          }

        }
      )
    }
  }
  return (
    <Form onSubmit={handleSubmit(onSubmit)} type={onCloseModal?"modal":"regular"}>
      <FormRow label="Cabin name" error={errors?.name?.message}>
        <Input type="text" id="name"  disabled={isWorking} {...register("name",{
          required:"This field is required",})}/>
      </FormRow>

      <FormRow label="Maximum capacity" error={errors?.maxCapacity?.message}>
        <Input type="number" id="maxCapacity" disabled={isWorking} {...register("maxCapacity",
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
        <Input type="number" id="regularPrice" disabled={isWorking} {...register("regularPrice",
          {
            required:"This field is required",
            min:{
              value:1,
              message:"Regular price should be atleast 1"
            }
            // max:{
            //   value:6,
            //   message:"Regular price should be atmost 6 digit"
            // }
          }
        )}/>
      </FormRow>

      <FormRow  label="Discount" error={errors?.discount?.message}>
        <Input type="number" id="discount" defaultValue={0}  disabled={isWorking} {...register("discount",
          {
             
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
        <Button variation="secondary" type="reset"  onClick={()=>onCloseModal?.()}>
          Cancel
        </Button>
        <Button disabled={isWorking}>{isEditSession?"Edit Cabin":"Add cabin"}</Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
