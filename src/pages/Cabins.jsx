import Heading from "../ui/Heading.jsx";
import Row from "../ui/Row.jsx";
import CabinTable from "../features/cabins/CabinTable.jsx";
import AddCabin from "../features/cabins/addCabin.jsx";
import CabinTableOperations from "../features/cabins/CabinTableOperations.jsx";



function Cabins() {

  
  return (

      <>
        <Row type="horizontal">
          <Heading as="h1">All cabins</Heading>
               <CabinTableOperations/>
        </Row>
        <Row>
           <CabinTable/>
           <AddCabin/>
        </Row>
      </>
  
  );
}

export default Cabins;
