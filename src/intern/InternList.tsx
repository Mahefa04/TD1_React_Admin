import { Datagrid, List, TextField,
    NumberField, BooleanField, EditButton, DeleteButton,
    ReferenceField
 } from "react-admin";

export const InternList = () => (
    <List>  
        <Datagrid>
            <TextField source="firstname" label="Prénom" />
            <TextField source="lastname" label="Nom" />
            <TextField source="email" label="Email" />
            <TextField source="department" label="Département" />
            <ReferenceField source="employeeId" label="Employé référent" reference="employees"/>
            <NumberField 
                source="salaire" 
                label="Salaire" 
                options={{ style: 'currency', currency: 'EUR' }}
            />
            <BooleanField source="remuneration" label="Rémunération" />
            <EditButton label="Modifier"/>
            <DeleteButton label="Supprimer" />
        </Datagrid>
    </List>
);
