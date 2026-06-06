import React from 'react'
import { Card, Paper } from '@material-ui/core';
import { Typography } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';


const useStyles = makeStyles(theme => ({
    root:{
        backgroundColor: '#fdfdff',
    },
    pageHeader: {
        display: 'flex', 
        padding: theme.spacing(4 ),
        marginBottom: theme.spacing(2)
    },
    pageIcon: {
        display: 'inline-block',
        padding: theme.spacing(2),
        color: 'theme.palette.primary.main'
    },
    pageTitle: {
        paddingLeft: theme.spacing(4),
        '& .MuiTypography-subtitle2': {
            opacity: '0.6'
        } 
    }
})) 

export default function  (props) {

    const classes = useStyles();    
    const {title, subtitle, icon} = props; 

  return (
    <Paper elevation={0} square className={classes.root}> 
        <div className={classes.pageHeader}>
            <Card className={classes.pageIcon}>
                {icon}
            </Card> 
            <div className={classes.pageTitle} >
                <Typography 
                variant="h6"
                component="div"
                >
                {title} 
                </Typography> 
                <Typography 
                variant="subtitle2"
                component="div"
                >
                {subtitle} 
                </Typography>       
            </div> 
        </div>

    </Paper>
  ) 
}
