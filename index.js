const express = require( 'express' )
const user_routes = require( './routes/user_routes' )
const app = express();

app.use( express.json( ) )
app.use( '/user', user_routes )

app.get( '/', ( req, res ) => {
  console.log( 'OK' );
  res.status( 200 ).send( 'Server is running' )
})

app.listen( 3000, (  ) => {
  console.log( 'the server started successfully\ncurrently running at 127.0.0.1:3000' );
})