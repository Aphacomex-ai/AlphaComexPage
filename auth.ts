import NextAuth from "next-auth";
import Credentials from 'next-auth/providers/credentials';
import { findUserByCredentials } from "@/lib/user";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Credentials({
        credentials: {
            email: {},
            senha: {},
        },
        authorize: async (credentials) =>{

            //logica de autenticação

            //procura usuario com credenciais
            const user = await findUserByCredentials(
                credentials.email as string, 
                credentials.senha as string,
            )


            //se nao autorizado retorna null

            
            //se autorizado retorna user

            return {
                name: 'alguem',
                email: 'teste@gmail.com',
                passwoer: '1234',
             }
        }
  })],
});