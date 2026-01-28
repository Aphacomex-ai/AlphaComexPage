"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Form from "next/form";
import registerAction from "./registerAction";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";

export default function FormCadastro() {
  //Mostra erro + amigavel caso o usuario ja existir
  const [state, formAction, isPedding] = useActionState(registerAction, null);

  useEffect(() => {
    if (!state) return;

    if (state.success === false) {
      toast.error(state.message);
    }

    if (state.success === true) {
      toast.success(state.message);
    }
  }, [state]);

  return (
    <>
      <Form action={formAction} className="grid grid-cols-2 gap-4 border-none">

        <div className="grid gap-2">
          <Label>Nome Completo</Label>
          <Input name="nome" type="Text" placeholder="Nome" required />
        </div>

        <div className="grid gap-2">
          <Label>Nome de usuario</Label>
          <Input name="usuario" type="text" placeholder="Usuario" required />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            name="email"
            type="email"
            placeholder="m@example.com"
            required
          />
        </div>

        <div className="grid gap-2">
          <div className="flex items-center">
            <Label>Password</Label>
            <a
              href="#"
              className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
            >
              Esqueceu sua senha?
            </a>
          </div>
          <Input name="senha" type="password" placeholder="Sua senha" required />
        </div>


        <div>
          
        </div>

        
          <Button
            type="submit"
            className="col-span-2 justify-self-center w-50 bg-blue-950 hover:bg-blue-900 cursor-pointer"
          >
            Cadastrar
          </Button>

      </Form>
    </>
  );
}