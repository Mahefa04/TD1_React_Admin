import { Show, SimpleShowLayout, TextField, EmailField, NumberField } from 'react-admin';

export const EmployeeShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="firstName" label="Prénom" />
            <TextField source="lastName" label="Nom" />
            <EmailField source="email" label="Email" />
            <NumberField source="salary" label="Salaire" />
        </SimpleShowLayout>
    </Show>
);