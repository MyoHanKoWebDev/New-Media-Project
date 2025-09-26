const mongoose = require('mongoose')

const newsSchema = mongoose.Schema({
    title : {
        type : String,
        require : true
    },
    description : {
        type : String,
        require : true
    },
    author : {
        type : String,
        require : true
    },
    type : {
        type : Array,
        require : true
    },
},{timestamps : true})

module.exports = mongoose.model('News',newsSchema)