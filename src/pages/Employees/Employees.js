import React, {useState} from 'react'
import EmployeeForm from './EmployeeForm';
import PageHeader from '../../components/PageHeader';
import { PeopleOutlineTwoTone } from '@material-ui/icons'; 
import { Paper, TableBody, Toolbar } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import useTable from '../../components/useTable';
import * as EmployeeService from '../../services/employeeService'; 
import { TableRow, TableCell } from '@material-ui/core';
import Controls from '../../components/controls/Controls';
import { Search } from '@material-ui/icons';
import { InputAdornment } from '@material-ui/core';
import AddIcon from '@material-ui/icons/Add';
import Popup from '../../components/Popup';
import EditOutlined from '@material-ui/icons/EditOutlined';
import CloseIcon from '@material-ui/icons/Close';
import Notification from '../../components/Notification';
import ConfirmDialog from '../../components/controls/ConfirmDialog';

const useStyles = makeStyles(theme => ({
    pageContent: {
        margin: theme.spacing(5),
        padding: theme.spacing(3)
    },
    searchInput: {
        width: '75%'
    },
    newButton: {
        position: 'absolute',
        right: '10px'
    }
}))

const headCells = [
    {id: 'fullName', label: 'Employee Name'},
    {id: 'email', label: 'Email Address'},
    {id: 'mobile', label: 'Mobile Number'},
    {id: 'department', label: 'Department'},
    {id: 'actions', label: 'Actions', disableSorting: true}
]

export default function () {
    const classes = useStyles();
    const [notify, setNotify] = useState({ isOpen: false, message: '', type: '' });
    const [recordforEdit, setRecordForEdit] = useState(null);
    const [records, setRecords] = useState(EmployeeService.getAllEmployees());
    const [filterFn, setFilterFn] = useState({fn: items => { return items; }})
    const [openPopup, setOpenPopup] = useState(false);
    const [confirmDialog, setConfirmDialog] = useState({ isOpen: false, title: '', subTitle: '' });


    const { TblContainer, TblHead, TblPagination, recordsAfterPagingAndSorting } = useTable(records, headCells, filterFn);
  
    const handleSearch = e => {
        let target = e.target;
        setFilterFn({fn: items => {
            if(target.value === "")
                return items;
            else
                return items.filter(x => x.fullName.toLowerCase().includes(target.value.toLowerCase()))
        }})
    }

    const addOrEdit = (employee, resetForm) => {
      if(employee.id === 0)
        EmployeeService.insertEmployee(employee);
      else
        EmployeeService.updateEmployee(employee);
      resetForm();
      setRecordForEdit(null);
      setOpenPopup(false);
      setRecords(EmployeeService.getAllEmployees());
      setNotify({
        isOpen: true,
        message: 'Submitted Successfully',
        type: 'success'
      });
    }

    const openInPopup = item => {
        setRecordForEdit(item);
        setOpenPopup(true);
    }

    const onDelete = id => {
        // if(window.confirm('Are you sure to delete this record?')) {
        setConfirmDialog({
            ...confirmDialog,
            isOpen: false
        })
            EmployeeService.deleteEmployee(id);
            setRecords(EmployeeService.getAllEmployees());
            setNotify({
                isOpen: true,
                message: 'Deleted Successfully',
                type: 'error'
            });
        // }
    }

    return (
    <>
    <PageHeader
            title="New Employee"  
            subtitle="Welcome to your Stock Management System"
            icon={<PeopleOutlineTwoTone fontSize="large"/>}
           />  
    <Paper className={classes.pageContent}>       
      {/* <EmployeeForm /> */}
      <Toolbar>
        <Controls.Input
        label="Search Employees"
          className={classes.searchInput}
          InputProps={{
            startAdornment: (<InputAdornment position="start">
              <Search />
              </InputAdornment>)
          }}
          onChange={handleSearch} 
        />
        <Controls.Button
          text="Add New"
          className={classes.newButton}
          variant="outlined"
          startIcon={<AddIcon />}
          onClick={() => {setOpenPopup(true); setRecordForEdit(null)}} 
        />
      </Toolbar>
      <TblContainer>
        <TblHead />
        <TableBody>
          { 
          recordsAfterPagingAndSorting().map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.fullName}</TableCell>
              <TableCell>{item.email}</TableCell>
              <TableCell>{item.mobile}</TableCell>
              <TableCell>{item.department}</TableCell>
              <TableCell>
                <Controls.ActionButton
                  color="primary"
                  text="Edit"
                  onClick={() => openInPopup(item)}
                >
                    <EditOutlined 
                    fontSize="small"
                    color="primary"
                    />
                </Controls.ActionButton>
                <Controls.ActionButton
                  color="secondary"
                  text="Delete"
                  onClick={() => {
                    setConfirmDialog({
                      isOpen: true,
                      title: 'Are you sure you want to delete this record?',
                      subTitle: 'This action cannot be undone.',
                      onConfirm: () => { onDelete(item.id) }
                    })
                  }}
                >
                    <CloseIcon
                    fontSize="small"
                    color="secondary"
                    />
                </Controls.ActionButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TblContainer>
      <TblPagination />
    </Paper>
    <Popup
      title="Employee Form"
      openPopup={openPopup}
      setOpenPopup={setOpenPopup}
    >
      <EmployeeForm 
        recordForEdit={recordforEdit}
        addOrEdit={addOrEdit}
      />
    </Popup>
    <Notification
      notify={notify}
      setNotify={setNotify}
    />
    <ConfirmDialog
      confirmDialog={confirmDialog}
      setConfirmDialog={setConfirmDialog}
    />
    </>
  )
}
