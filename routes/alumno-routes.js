var router = require('express').Router()
var {alumno} = require('../models/conexion')

router.get('/',(req,res) => {
    res.render('pages/index')
})

router.get('/insertarAlumno', (req,res)=>{
    res.render('pages/insertarAlumno')
})

router.post('/guardarAlumno',(req,res) =>{
    alumno.create(req.body)
    .then(() => {
        console.log('Se insertó correctamente el alumno')
        res.redirect('/listarAlumnos')
    })

    .catch((e) =>{
        console.log('Error al insertar: '+e)
    })
})

router.get('/listarAlumnos', (req,res) =>{
    alumno.findAll()
    .then((data) => {
        res.render('pages/listarAlumnos' , {alumnos:data})
    })
    .catch ((e) => {
        console.log('Error en la consulta: '+e)
    })
})

router.get('/buscarAlumno/:idAlumno', (req,res)=>{
    alumno.findAll({
        where: {
            idAlumno: req.params.idAlumno
        }
    })
    .then((data) =>{
        res.render('pages/modificarAlumno', {alumno:data})
    })
    .catch ((e) =>{
        console.log('Error en la consulta: '+e)
    })
})

router.post('/modificarAlumno', (req,res) => {
    var idAlumno = req.body.idAlumno
    const alumnoModificado ={
        nombreAlumno: req.body.nombreAlumno,
        apellidosAlumno: req.body.apellidosAlumno,
        gradoAlumno: req.body.gradoAlumno,
        grupoAlumno: req.body.grupoAlumno,
        nombreTutor: req.body.nombreTutor,
        telefonoTutor: req.body.telefonoTutor
    }

    alumno.update(alumnoModificado,{
        where:{
            idAlumno: idAlumno
        }
    })

    .then(()=>{
        console.log('Alumno modificado exitosamente')
        res.redirect('/listarAlumnos')
    })
    .catch((e) => {
        console.log('Error al modificar: '+e)
    })
})

router.get('/eliminarAlumno/:idAlumno', (req,res) => {
    alumno.destroy({
        where: {
            idAlumno:req.params.idAlumno,

        }
    })

     .then(()=>{
        console.log('Alumno eliminado exitosamente')
        res.redirect('/listarAlumnos')
    })
    .catch((e) => {
        console.log('Error al eliminar: '+e)
    })
})

module.exports = router;
