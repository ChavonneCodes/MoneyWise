//translated between HTTP and the service
import { asyncHandler } from '../../shared/asyncHandler';
import { registerUser } from './auth.service';

//asyncHandler wraps this function that  registers the User with error handling 
export const register = asyncHandler(async (req, res) => {
  const user = await registerUser(req.body);
  //password hash removed because of the Monoose toJSON transform
  res.status(201).json({ user });
});