import Spinner from "../../ui/Spinner"
import CabinRow from "./CabinRow";
import { useCabin } from "./useCabin";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import Empty from "../../ui/Empty";
import { useSearchParams } from "react-router-dom";


export default function CabinTable() {
  const{isLoading,cabins}=useCabin();
  const[searchParams]=useSearchParams();

  if(isLoading)return<Spinner/>
  if(!cabins.length)return<Empty resourceName="Cabins"/>


  //1 FILTER

  const filtereValue=searchParams.get("discount") || "all";
  console.log(filtereValue);
  let filteredCabins;

  if(filtereValue==="all")
  {
    filteredCabins=cabins
  }
  else if(filtereValue==="no-discount"){
     filteredCabins=cabins?.filter((cabin)=>cabin.discount===0);
  }
   else if(filtereValue==="with-discount"){
    filteredCabins=cabins?.filter((cabin)=>cabin.discount>0);
  }
  else{
    filteredCabins=cabins
  }

  //2 SORTING

  const sortBy=searchParams.get("sortBy") || "startDate-asc";
  console.log(sortBy);
  const[field,direction]=sortBy.split("-");
  const modifier=direction==="asc"?1:-1
  const sortedCabins=filteredCabins.sort((a,b)=>(a[field]-b[field])* modifier);
 

  // if(filtereValue==="all")
  // {
  //   filteredCabins=cabins
  // }
  // else if(filtereValue==="no-discount"){
  //    filteredCabins=cabins?.filter((cabin)=>cabin.discount===0);
  // }
  //  else if(filtereValue==="with-discount"){
  //   filteredCabins=cabins?.filter((cabin)=>cabin.discount>0);
  // }
  // else{
  //   filteredCabins=cabins
  // }
  return (
<Menus>
    <Table columns='0.6fr 1.8fr 2.2fr 1fr 1fr 1fr'>
      <Table.Header>
        <div></div>
        <div>Cabin</div>
        <div>Capacity</div>
        <div>Price</div>
        <div>Discount</div>
        <div></div>
      </Table.Header>

      <Table.Body data={sortedCabins} render={(cabin)=><CabinRow cabin={cabin} key={cabin.id}/>}/>

    </Table>
</Menus>
 
  )
}
