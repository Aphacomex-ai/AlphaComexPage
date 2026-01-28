import { compareSync } from "bcryptjs";
import db from "./db";

type User = {
    nome: string
    email: string
    password?: string,
}

export async function findUserByCredentials(email: string, 
    password: string): Promise<User | null > {
        const user = await db.usuarios.findFirst({
            where:{
                email: email,
            }
        });

        if(!user){
            return null
        }

        const passwordMatch = compareSync(password, user.senha);

        if(passwordMatch){
            return{email: user.email, nome: user.nome }
        }
        return null
  
}