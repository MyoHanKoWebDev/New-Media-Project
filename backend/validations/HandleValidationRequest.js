const {validationResult} = require('express-validator')

const HandleValidationRequest = (req,res,next) => {
    const results = validationResult(req);
    if(!results.isEmpty()){
        return res.status(400).send({errors: results.mapped()})
    }else{
        next();
    }
}

module.exports = HandleValidationRequest;