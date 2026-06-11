import { Admin, Resource } from 'react-admin';
import { EmployeeList } from './employees/EmployeeList';
import { EmployeeCreate } from './employees/EmployeeCreate';
import { EmployeeEdit } from './employees/EmployeeEdit';
import { EmployeeShow } from './employees/EmployeeShow';
import { InternList } from './intern/InternList';
import  dataProvider  from './dataProvider';

const App = () => (
  <Admin dataProvider={dataProvider}>
    <Resource 
      name="employees"
      list={EmployeeList}
      create={EmployeeCreate}
      edit={EmployeeEdit}
      show={EmployeeShow}
    />
    <Resource
      name="intern"
      list={InternList}
    />
  </Admin>
);

export default App;