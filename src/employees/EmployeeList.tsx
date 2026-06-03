// src/employees/EmployeeList.tsx
import {
    List,
    Datagrid,
    TextField,
    NumberField,
    BooleanField,
    SearchInput,
    SelectInput,
    EditButton,
    DeleteButton,
    Pagination,
    CreateButton
} from 'react-admin';

// Filtres avec recherche et sélection par département
const EmployeeFilters = [
    <SearchInput source="q" placeholder="Rechercher par nom, email..." alwaysOn />,
    <SelectInput 
        source="department"
        label="Département"
        choices={[
            { id: 'Informatique', name: 'Informatique' },
            { id: 'Marketing', name: 'Marketing' },
            { id: 'RH', name: 'RH' },
            { id: 'Finance', name: 'Finance' },
        ]}
        alwaysOn
    />
];

// Pagination personnalisée (5 éléments par page par défaut)
const EmployeePagination = () => <Pagination rowsPerPageOptions={[5, 10, 25]}/>;

const ListActions = () => (
    <>
        <div>
            <CreateButton label="Ajouter un employé" />
        </div>
    </>
);

export const EmployeeList = () => (
    <List 
        filters={EmployeeFilters} 
        pagination={<EmployeePagination />}
        perPage={5}
        actions={<ListActions />}
    >
        <Datagrid rowClick="show">
            <TextField source="firstname" label="Prénom" />
            <TextField source="lastname" label="Nom" />
            <TextField source="email" label="Email" />
            <TextField source="department" label="Département" />
            <NumberField 
                source="salaire" 
                label="Salaire" 
                options={{ style: 'currency', currency: 'EUR' }}
            />
            <BooleanField source="active" label="Actif" />
            <EditButton label="Modifier"/>
            <DeleteButton label="Supprimer" />
        </Datagrid>
    </List>
);

export const EmployeeCreate = () => (
    <div>Formulaire de création d'employé à implémenter</div>
);

export const EmployeeEdit = () => (
    <>
        <div>Formulaire de modification d'employé à implémenter</div>
        <h1 style={{ display: 'flex', justifyContent: 'center', marginTop: '2em' }}>
            <TextField source="firstname"/>
            <TextField source="lastname"/>
        </h1>
    </>

);