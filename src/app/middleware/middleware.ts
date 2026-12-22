import { NextFunction, Request, Response } from "express";
import { error } from "node:console";
import { verifyUserToken } from "../auth/token.js";

export function authenticationMiddleware(){
  return function (req: Request, res: Response, next: NextFunction){
    const header = req.headers['authorizatio']
    if(!header) return next();

    if(typeof header !== 'string' || !header.startsWith('Bearer')){
        return res.status(400).json({error: 'authorization header must start with Bearer'})
    }

    const token = header.split(" ")[1]

    if(!token) return res.status(400).json({error: 'authorization header must start with Bearer and followed by token'})
        const user  = verifyUserToken(token);

    // @ts-ignore
    req.user = user;

    next()

  }
}

export function restrictToauthenticatedUser(){
    return function(req: Request, res: Response, next: NextFunction){
        // @ts-ignore
        if(!req.user) return res.status(401).json({error: 'authentication required'})
        
    return next();
    }
}