var express = require ('express')
var alumnoRoutes = require('./routes/alumno-routes')

var app = express()

app.set('view engine','ejs')
app.use(express.urlencoded({extended:true}))
app.get('/estilos.css', (req,res) => {
    res.sendFile(__dirname + '/views/sections/estilos.css')
})

app.use('/',alumnoRoutes)

var port = process.env.port || 3000
app.listen(port, () => {
    console.log('Servidor iniciado en el puerto: '+port)
})
