# DevTinder APIs

authRouter
- POST /signup
- POST /login
- POST /logout 

profileRouter
- GET /profile/view
- PATCH /profile/edit
- PATCH /profile/password  //Forgot Password

connectionRequestRouter
:status - interested, ignored
- POST /request/send/interested/:userId
- POST /request/send/ignored/:userId
- POST /request/review/accepted/:requestedId
- POST /request/review/rejected/:requestedId

userRouter
- GET /connections
- GET /requests/received
- GET /feed



Status: interested, ignored, accepted, rejected