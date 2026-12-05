var sequelize = require('sequelize')

module.exports = (conexion) => {
    const modeloAlumno = conexion.define('alumno', {
        idAlumno: {
            type : sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombreAlumno: {
            type: sequelize.STRING
        },
        apellidosAlumno : {
            type: sequelize.STRING
        },
        gradoAlumno : {
            type: sequelize.INTEGER
        },
        grupoAlumno : {
            type: sequelize.STRING
        },
        nombreTutor : {
            type: sequelize.STRING
        },
        telefonoTutor : {
            type: sequelize.STRING
        }
    });
    return modeloAlumno;
}
