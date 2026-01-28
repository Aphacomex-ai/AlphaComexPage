"use server";
import db from "@/lib/db";
import { hashSync } from "bcryptjs";

export default async function registerAction(
  _prevState: any,
  formData: FormData,
) {
  const entries = Array.from(formData.entries());
  const data = Object.fromEntries(entries) as {
    nome: string;
    usuario: string;
    email: string;
    senha: string;
  };

  console.log(data);

  if (!data.nome || !data.email || !data.usuario) {
    return {
      message: "Insira todos os dados!",
      success: false,
    };
  }

  //Caso ja exista um usuario
  const user = await db.usuarios.findUnique({
    where: {
      email: data.email,
    },
  });

  if (user) {return {
      message: "Usuario ja existe!",
      success: false,
    };
  }

  //Se nao existe, cria usuario
  await db.usuarios.create({
    data: {
      nome: data.nome,
      usuario: data.usuario,
      email: data.email,
      senha: hashSync(data.senha),
    },
  });

  return {
      message: "Usuario Criado com sucesso!!",
      success: true,
  }
}