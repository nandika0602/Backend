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
- POST /request/send/:status/:userId
- POST /request/send/interested/:userId
- POST /request/send/ignored/:userId

- POST /request/review/:status/:userId
- POST /request/review/accepted/:requestedId
- POST /request/review/rejected/:requestedId

userRouter
- GET /user/connections
- GET /user/requests/received
- GET /user/feed



Status: interested, ignored, accepted, rejected