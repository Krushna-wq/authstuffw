import jwt from "jsonwebtoken";
// import { configDotenv } from "dotenv";

export interface UserTokenPayload{
    id: string,

}

let JWT_SECRET = 'usertokengenerator'
export function generateUserToken(payload: UserTokenPayload){
    const token = jwt.sign(payload, JWT_SECRET)
    return token;
}

export function verifyUserToken(token: string){
    try{
    const payload = jwt.verify(token, JWT_SECRET) as UserTokenPayload;
    return payload;
    }catch(error){
      return null
    }
}

