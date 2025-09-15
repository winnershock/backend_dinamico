function exito(res, data = null, message = "Operacion exitosa", status = 200) {
    return res.status(status).json({
        ok: true,
        mensaje,
        data
    });
}

function fallo(res, message = "Error interno del servidor", status = 500){
    return res.status(status).json({
        ok: false,
        message
    });
}

module.exports = {exito, fallo};

