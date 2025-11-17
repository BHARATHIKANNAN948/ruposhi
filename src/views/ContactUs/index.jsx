import DefaultLayout from "../../layouts/defaultLayout";
import Title from '../../components/Title'
import Contactus_Component from "../../components/contact-componnet";

function Contactus() {
  return (
    <>  
      <Title title="ContactUs | Ruposhi Global">
        <DefaultLayout>
            <Contactus_Component />
        </DefaultLayout>

      </Title>
    </>
  );
}

export default Contactus;
