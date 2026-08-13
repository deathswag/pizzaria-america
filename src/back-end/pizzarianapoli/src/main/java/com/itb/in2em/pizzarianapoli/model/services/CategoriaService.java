package com.itb.in2em.pizzarianapoli.model.services;

import java.util.ArrayList;
import java.util.List;

import com.itb.in2em.pizzarianapoli.model.entity.Categoria;

public class CategoriaService {

    private static List<Categoria> CATEGORIAS = new ArrayList<>();

    static {
        Categoria c1 = new Categoria();
        c1.setId(1L);
        c1.setNome("Pizza");

        Categoria c2 = new Categoria();
        c2.setId(2L);
        c2.setNome("Bebidas");

        CATEGORIAS.add(c1);
        CATEGORIAS.add(c2);
    }

    public List<Categoria> listarTodos() {
        return CATEGORIAS;
    }
}