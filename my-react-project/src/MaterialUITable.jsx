
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';

function MaterialUITable() {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>ID</TableCell>
          <TableCell>Name</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        <TableRow>
          <TableCell>1</TableCell>
          <TableCell>ABC</TableCell>
        </TableRow>

        <TableRow>
          <TableCell>2</TableCell>
          <TableCell>DEF</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

export default MaterialUITable;
