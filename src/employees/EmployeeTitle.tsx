import { useRecordContext } from "react-admin";

export const EmployeeTitle = () => {
  const record = useRecordContext();

  console.log(record);

  if (!record) return <span>Modifier</span>;

  return (
    <span>
      {record.firstname} {record.lastname}
    </span>
  );
};