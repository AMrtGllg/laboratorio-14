function generarContraseña() {
    let contraseña = "";
    for (let i=0 ; i<6; i++) {
        contraseña += Math.floor(Math.random()*10);
    }
    return contraseña;
}

alert("Contraseña: "+ generarContraseña());