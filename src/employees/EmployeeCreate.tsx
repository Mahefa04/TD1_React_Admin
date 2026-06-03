import {
    Create,
    SimpleForm,
    TextInput,
    NumberInput,
    BooleanInput,
    required,
} from 'react-admin';

export const EmployeeCreate = () => (
    <Create title="Ajouter un employé">
        <SimpleForm>
            <TextInput source="firstname" label="Prénom" validate={required()} />
            <TextInput source="lastname" label="Nom" validate={required()} />
            <TextInput source="email" label="Email" validate={required()} />
            <TextInput source="department" label="Département" validate={required()} />
            <NumberInput source="salaire" label="Salaire, 1500£ minimum" validate={[required(), (value) => {
                if (value < 1500) return 'Le salaire doit être supérieur à 1500€';
                return undefined;
            }]}/>
            <BooleanInput source="active" label="Actif" defaultValue={true} />
        </SimpleForm>
    </Create>
);