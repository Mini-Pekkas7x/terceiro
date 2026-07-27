/* =========================================================
   JOGOS TERCEIRÃO - JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       ELEMENTOS DOS JOGOS
    ===================================================== */

    const botoesCategoria =
        document.querySelectorAll(".botao-categoria");

    const conteudosCategoria =
        document.querySelectorAll(".conteudo-categoria");



    /* =====================================================
       ALTERNAR JOGOS MASCULINO / FEMININO
    ===================================================== */

    botoesCategoria.forEach(botao => {

        botao.addEventListener("click", () => {

            // Pega a categoria do botão clicado
            const categoria =
                botao.dataset.categoria;


            // Remove o estado ativo dos botões
            botoesCategoria.forEach(item => {

                item.classList.remove("ativo");

            });


            // Ativa o botão clicado
            botao.classList.add("ativo");


            // Esconde todas as tabelas
            conteudosCategoria.forEach(conteudo => {

                conteudo.classList.remove("ativo");

            });


            // Procura o conteúdo correspondente
            const conteudoAtivo =
                document.querySelector(
                    `.conteudo-categoria[data-conteudo="${categoria}"]`
                );


            // Mostra o conteúdo correspondente
            if (conteudoAtivo) {

                conteudoAtivo.classList.add("ativo");

            }

        });

    });



    /* =====================================================
       ELEMENTOS DOS JOGADORES
    ===================================================== */

    const botoesJogadores =
        document.querySelectorAll(".botao-jogadores");

    const listasJogadores =
        document.querySelectorAll(".lista-jogadores");



    /* =====================================================
       ALTERNAR JOGADORES MASCULINO / FEMININO
    ===================================================== */

    botoesJogadores.forEach(botao => {

        botao.addEventListener("click", () => {

            // Pega a categoria selecionada
            const categoria =
                botao.dataset.jogadores;


            // Remove ativo dos botões
            botoesJogadores.forEach(item => {

                item.classList.remove("ativo");

            });


            // Ativa o botão clicado
            botao.classList.add("ativo");


            // Esconde todas as listas
            listasJogadores.forEach(lista => {

                lista.classList.remove("ativo");

            });


            // Procura a lista correspondente
            const listaAtiva =
                document.querySelector(
                    `.lista-jogadores[data-lista="${categoria}"]`
                );


            // Mostra a lista correspondente
            if (listaAtiva) {

                listaAtiva.classList.add("ativo");

            }

        });

    });



    /* =====================================================
       SELECIONAR LINHA DA TABELA
    ===================================================== */

    const linhasTabela =
        document.querySelectorAll(
            ".tabela tbody tr"
        );


    linhasTabela.forEach(linha => {

        linha.addEventListener("click", () => {

            // Remove a seleção das outras linhas
            linhasTabela.forEach(item => {

                item.classList.remove(
                    "linha-selecionada"
                );

            });


            // Seleciona a linha clicada
            linha.classList.add(
                "linha-selecionada"
            );

        });

    });



    /* =====================================================
       ANIMAÇÃO AO APARECER NA TELA
    ===================================================== */

    const secoes =
        document.querySelectorAll("section");


    const observador =
        new IntersectionObserver(

            (entradas) => {

                entradas.forEach(entrada => {

                    if (
                        entrada.isIntersecting
                    ) {

                        entrada.target.classList.add(
                            "secao-visivel"
                        );

                    }

                });

            },

            {
                threshold: 0.1
            }

        );


    secoes.forEach(secao => {

        observador.observe(secao);

    });



    /* =====================================================
       ANIMAÇÃO DOS CARDS DOS JOGADORES
    ===================================================== */

    const cards =
        document.querySelectorAll(
            ".card-jogador"
        );


    cards.forEach((card, index) => {

        card.style.opacity = "0";

        card.style.transform =
            "translateY(30px)";


        setTimeout(() => {

            card.style.transition =
                "opacity 0.5s ease, transform 0.5s ease";

            card.style.opacity = "1";

            card.style.transform =
                "translateY(0)";

        }, 100 + (index * 100));

    });
});