//authentication router
//defines which URLs belong to your authentication functionality and which functions should handle requests to those URLSs

import {Router} from 'express';
//check whether data sent by angular matches schema eith a valid name, email and passwords
import {validateBody} from '../../middleware/validate';
//schema that defines what valid registration looks like
import {registerSchema} from './auth.schemas';
//registration controller. coordinates the registration request. Receives, calls registration service and sends response back
import {register} from './auth.controller';

const router=Router();
//POST request reaches /register first validate the request body with the schema and if it succeeds run the registration controller
//defines route that responds to HTTP post requests
router.post('/register',validateBody(registerSchema),register);

export{router as  authRouter};