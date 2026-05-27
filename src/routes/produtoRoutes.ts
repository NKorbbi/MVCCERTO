import { Router } from "express";
import { getProdutos,

 } from "../controllers/produtoController";

 const router = Router();

 router.get('/Produtos',getProdutos)


export default router;