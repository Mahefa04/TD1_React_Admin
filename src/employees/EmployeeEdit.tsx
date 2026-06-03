import { Edit, SimpleForm, TextInput, NumberInput, required, email } from 'react-admin';
import { EmployeeTitle } from "./EmployeeTitle";

export const EmployeeEdit = () => {

  return (
    <Edit title={<EmployeeTitle />}>
      <SimpleForm>
        <TextInput source="firstName" label="Prénom *" validate={[required()]} />
        <TextInput source="lastName" label="Nom *" validate={[required()]} />
        <TextInput source="email" label="Email *" validate={[required(), email()]} />
        <NumberInput source="salary" label="Salaire *" validate={[required()]} />
      </SimpleForm>
    </Edit>
  );
};