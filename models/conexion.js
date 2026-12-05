var sequelize = require ('sequelize')
var alumnoModelo = require ('./alumno')

const conexion = new sequelize ('alumnos', 'Q2Xdjd9pjZRZtKT.root', '1WiZHAjLja771RFW',{
    host: 'gateway01.us-east-1.prod.aws.tidbcloud.com',
    port: '4000',
    dialect: 'mysql',
    dialectOptions:{
        ssl: {
            minVersion: 'TLSv1.2',
            rejectUnauthorized: true
        }
    }

});

const alumno = alumnoModelo(conexion);

conexion.sync({force:false})
.then(() => {
    console.log('Conectado exitosamente a la BD')
})
.catch ((e) => {
    console.log('Error en la conexion : '+e)
});

module.exports = {
    alumno
}
