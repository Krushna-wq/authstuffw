import express from 'express';
import type {Router} from 'express';
import AuthenticationController from './controller.js';
import { restrictToauthenticatedUser } from '../middleware/middleware.js';

const authenticationController = new AuthenticationController()

export const authRouter: Router = express.Router()

authRouter.post('/sign-up', authenticationController.handleSignup.bind(authenticationController))
authRouter.post('/sign-in', authenticationController.handleSignin.bind(authenticationController))
authRouter.get('/me', restrictToauthenticatedUser(), authenticationController.handleProfile.bind(authenticationController))