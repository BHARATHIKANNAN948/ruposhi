import DefaultLayout from "../../layouts/defaultLayout";
import Title from '../../components/Title'
import BuyTech_Componnet from "../../components/Buytech-component";

function BuyTech() {
  return (
    <>  
      <Title title="Buy tech | Ruposhi Global">
        <DefaultLayout>
            <BuyTech_Componnet />
        </DefaultLayout>

      </Title>
    </>
  );
}

export default BuyTech;
