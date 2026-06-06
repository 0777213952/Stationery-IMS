import React from 'react'
import { Dialog, DialogTitle, DialogContent, Typography } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';
import Controls from './controls/Controls';
import CloseIcon from '@material-ui/icons/Close';

const useStyles = makeStyles(theme => ({
    dialogWrapper: {
        padding: theme.spacing(2),
        position: 'absolute',
        top: theme.spacing(20),
        maxWidth : '780px',
        left: '32%',
    },
    dialogTitle: {
        paddingRight: '0px'
    }
}))

export default function Popup(props) {
    const { title, children, openPopup, setOpenPopup } = props;
    const classes = useStyles();
  return (
    <Dialog open={openPopup} classes={{ paper: classes.dialogWrapper }}>
      <DialogTitle className={classes.dialogTitle}>
        <div style={{display: 'flex'}}>
            <Typography variant="h6" component="div" style={{flexGrow: 1}}>
                {title}
            </Typography>
            <Controls.ActionButton 
                color="secondary"
                onClick={() => setOpenPopup(false)}>
                <CloseIcon color="secondary"/>
            </Controls.ActionButton>
        </div>
      </DialogTitle>
      <DialogContent dividers>
        <div>{children}</div>
      </DialogContent>
    </Dialog>
  )
}
