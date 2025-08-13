const ErrorApi = require("../error/errorApi.js");

module.exports = function(err, req, res, next){
    console.log(err);
    if (err instanceof ErrorApi){
        return res.status(err.status).json(err.message);
    }
    return res.status(500).json(`Unexpected error`);
}