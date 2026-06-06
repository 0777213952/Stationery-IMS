import { IconButton, Typography } from '@material-ui/core';
import React from 'react'
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from '@material-ui/core';
import Controls from './Controls';
import { makeStyles } from '@material-ui/core/styles';
import NotListedLocationIcon from '@material-ui/icons/NotListedLocation';

const useStyles = makeStyles(theme => ({
    dialog: {
        position: 'absolute',
        top: theme.spacing(5),
        padding: theme.spacing(2)
    },
    dialogContent: {
        textAlign: 'center'
    },
    dialogTitle: {       
       textAlign: 'center'
    },
    dialogAction: {
        justifyContent: 'center'
    },
    titleIcon: {
        backgroundColor: theme.palette.secondary.light,
        color: theme.palette.secondary.main,
        '&:hover': {
            backgroundColor: theme.palette.secondary.light,
            cursor: 'default'
        },
        '& .MuiSvgIcon-root': {
            fontSize: '8rem'
        }
    }
}))

export default function ConfirmDialog(props) {

    const {confirmDialog, setConfirmDialog} = props;
    const classes = useStyles();
  return (
    <Dialog
      open={confirmDialog.isOpen}
      classes={{ paper: classes.dialog }}
    //   onClose={props.onClose}
    >
      <DialogTitle className={classes.dialogTitle}>
        <IconButton disableRipple
          className={classes.titleIcon}
        //   onClick={() => setConfirmDialog({ ...confirmDialog, isOpen: false })}
        >
         <NotListedLocationIcon color="secondary" />
        </IconButton>
      </DialogTitle>
      <DialogContent className={classes.dialogContent}>
        <Typography variant="h6">
          {confirmDialog.title}
        </Typography>
        <Typography variant="subtitle2">
          {confirmDialog.subTitle}
        </Typography>
      </DialogContent>
      <DialogActions className={classes.dialogAction}>
        <Controls.Button
          text="No"
          onClick={() => setConfirmDialog({ ...confirmDialog, isOpen: false })}
          color="default"
        />
        <Controls.Button
          text="Yes"
          onClick={confirmDialog.onConfirm}
          color="secondary"
        />
      </DialogActions>
    </Dialog>
  )
}
