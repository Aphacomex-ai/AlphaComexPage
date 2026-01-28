import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import FormCadastro from "./formCadastro";
import { MenuUser } from "../../../components/menuUser";
import { Button } from "@/components/ui/button";

export default function CadastroUsuarios() {

  

  return (
    <>
      <div className="lg:flex lg:items-center lg:justify-between m-5 border-1 p-5 rounded-2xl border-blue-900">
        <div className="min-w-0 flex-1">
          <h2 className=" text-2xl font-bold text-white sm:truncate sm:text-3xl sm:tracking-tight">
            Usuario
          </h2>

          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
            <img className="w-10" src="../trabalhador-de-escritorio.png" />
            <span className="text-gray-400">Administrador</span>
          </div>
        </div>
        <MenuUser/>
      </div>


      <div className="ContainerUser col-span-2 justify-self-center">

        <div className="FormCadastro  h-200 flex flex-col gap-5 bg- border bg-blue-900 p-5 rounded-2xl border-blue-900">
      
            <h1>Cadastrar Usuarios</h1>
            <p>
              Crie e cadastre usuarios / Definir permissoes de Usuarios
            </p>

          <CardContent>
            
            <FormCadastro/>
            
          </CardContent>
        </div>


      </div>
    </>
  );
}