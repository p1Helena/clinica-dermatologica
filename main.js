$(document).ready(function() {

    // Máscara de telefone
    $('#telefone').mask('(00) 00000-0000');

    // Validação do formulário
    $('#fale-conosco form').validate({
        rules: {
            nome: {
                required: true,
                minlength: 2,
                normalizer: function(value) {
                    return value.trim();
                }
            },
            email: {
                required: true,
                email: true
            },
            telefone: {
                required: false,
                minlength: 14
            },
            mensagem: {
                required: true,
                normalizer: function(value) {
                    return value.trim();
                }
            }
        },
        messages: {
            nome: {
                required: 'Por favor, insira seu nome.',
                minlength: 'Insira um nome válido.'
            },
            email: {
                required: 'Por favor, insira seu e-mail.',
                email: 'Insira um e-mail válido.'
            },
            telefone: {
                minlength: 'Insira um telefone válido com DDD.'
            },
            mensagem: {
                required: 'Por favor, escreva sua mensagem.'
            }
        },
        submitHandler: function(form) {
            alert('Simulação realizada com sucesso! Nenhum dado foi enviado.');

            form.reset();

            return false;
        },
        invalidHandler: function(evento, validador) {
            let camposIncorretos = validador.numberOfInvalids();

            if (camposIncorretos) {
                alert(`Existem ${camposIncorretos} campos incorretos.`);
            }
        }
    });

    // Fechar o menu mobile ao selecionar uma seção
    $('#cabecalho .nav-link').click(function() {
        const menu = $('#cabecalho .navbar-collapse.show');

        if (menu.length) {
            bootstrap.Collapse.getOrCreateInstance(
                menu[0],
                { toggle: false }
            ).hide();
        }
    });

    // Carregamento do Google Maps sob demanda
    $('#carregar-mapa').click(function() {
        const mapa = $('#google-mapa');
        const endereco = mapa.attr('data-src');

        mapa.attr('src', endereco);
        mapa.removeAttr('hidden');

        $(this).hide();
    });
});