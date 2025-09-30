const express = require( 'express' );
const router = express.Router();

const users = require( '../model/user_model' )

router.get( '/', async ( req, res ) => {
  const user = await users.find(  )
  res.status( 200 ).send( user )
})


router.get( '/:id', async ( req, res ) => {
  const user = await users.findById( req.params.id )
  res.status( 200 ).send( user )
})


router.post( '/', async ( req, res ) => { 
  const user = new users( req.body );
  const saved = await user.save(  );

  res.status( 201 ).json( saved );
});


router.put( '/:id', async ( req, res ) => {
  const saved = await users.findByIdAndUpdate( req.params.id, req.body,{ new:true } );
  res.status( 200 ).json( saved )
});


router.delete( '/:id', async ( req, res ) =>{
  try {
    const deleted_user = await users.findByIdAndDelete( req.params.id )
    if ( !deleted_user ) {
      return res.status( 404 ).send( "No data To delete" )
    }
    res.status( 200 ).json( {"message" : "Data deleted",deleted_user} )
  } catch ( err ) {
    res.status( 500 ).json( { "error":err.message } )
  }
})


module.exports = router;