import React from 'react'
import { Snackbar } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import Alert from '@material-ui/lab/Alert';

const useStyles = makeStyles(theme => ({
    root: {
        top: theme.spacing(9)
    },
}))

export default function Notification(props) {

    const { notify, setNotify } = props;
    const classes = useStyles();

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') {
          return;
        }
        setNotify({
            ...notify,
            isOpen: false
        })
      };

  return (
    <Snackbar
        open={notify.isOpen}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        onClose={handleClose}
        className={classes.root}
    >
        <Alert severity={notify.type} 
        onClose={handleClose}
        >
            {notify.message}
        </Alert>
    </Snackbar>
  )
}
