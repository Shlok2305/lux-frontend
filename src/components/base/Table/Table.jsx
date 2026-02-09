import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  getKeyValue,
} from "@nextui-org/react";
import { twMerge } from "tailwind-merge";

const defaultColumns = [
  {
    key: "bookingFor",
    label: "Package/Event",
  },
  {
    key: "pacakgeLink",
    label: "Link",
  },
  {
    key: "status",
    label: "STATUS",
  },
  {
    key: "actions",
    label: "ACTIONS",
  },
];

const LuxTable = ({
  columns = defaultColumns,
  rows = [],
  classNames = "",
  emptyContent = "No data to show here.",
}) => {
  const className = twMerge("", classNames);
  return (
    <Table aria-label="Example table with dynamic content" className>
      ={className}/
      <TableHeader columns={columns}>
        {(column) => <TableColumn key={column.key}>{column.label}</TableColumn>}
      </TableHeader>
      <TableBody items={rows} emptyContent={emptyContent}>
        {(item) => (
          <TableRow key={item.key}>
            {(columnKey) => (
              <TableCell>{getKeyValue(item, columnKey)}</TableCell>
            )}
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};

export default LuxTable;
