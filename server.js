import express from "express";
import pkg from "@prisma/client";

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const app = express();

app.use(express.json());

app.post("/users", async (req, res) => {
  await prisma.user.create({
    data: {
      email: req.body.email,
      name: req.body.name,
      age: req.body.age,
    },
  });

  res.status(201).json(req.body);
});

app.get("/users", async (req, res) => {
  let usuarios = [];

  if (req.query) {
    usuarios = await prisma.user.findMany({
      where: {
        name: req.query.name,
        email: req.query.email,
      },
    });
  } else {
    usuarios = await prisma.user.findMany();
  }

  res.status(200).json(usuarios);
});

app.put("/users/:id", async (req, res) => {
  await prisma.user.update({
    where: {
      id: req.params.id,
    },
    data: {
      email: req.body.email,
      name: req.body.name,
      age: req.body.age,
    },
  });

  res.status(201).json(req.body);
});

app.delete("/users/:id", async (req, res) => {
  await prisma.user.delete({
    where: {
      id: req.params.id,
    },
  });
  res.status(200).json({ message: "Usuário deletado" });
});

app.listen(3000);

/*  1) Tipo de rota / Método HTTP
    2) Endereço
 */

/*   1) Criar users
    2) Editar users
    3) Listar users
    4) Deletar users */
