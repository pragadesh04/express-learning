const mongoose = require( 'mongoose' )
mongoose.connect( 'mongodb://localhost:27017/mongoose-db' )

const UsersSchema = new mongoose.Schema({
  name : String,
  email : String,
  password : String
})

module.exports = mongoose.model( 'users', UsersSchema )