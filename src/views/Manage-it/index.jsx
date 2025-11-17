import DefaultLayout from "../../layouts/defaultLayout";
import Title from '../../components/Title'
import ManagedIt_Component from "../../components/Manage-component";

function ManageIt() {
  return (
    <>  
      <Title title="Manage it | Ruposhi Global">
        <DefaultLayout>
            <ManagedIt_Component />
        </DefaultLayout>
      </Title>
    </>
  );
}

export default ManageIt;
