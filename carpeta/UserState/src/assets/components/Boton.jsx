import React from 'react'

const Boton = ({label,onClick}) =>{
    return(

        <button onClick={onClick} type="button" className="boton btn btn-primary btn-lg">{label}</button>

        

    );
};

export default Boton;