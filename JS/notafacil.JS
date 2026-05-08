// Variaveis globais
    let textoGabarito = document.getElementById('textoGabarito')

// Botão para calcular notas
    const CalcularBtn = document.querySelector('#CalcularBtn')
    CalcularBtn.addEventListener('click', calcularNota)

// Recebendo nota final
    const FinalBtn = document.querySelector('#FinalBtn')
    FinalBtn.addEventListener('click', CalcularFinal)

// Função para verificar erros

    function verificarVazios(A1, A2, A3, A4, V2) {
        if(A1.trim() === '' || A2.trim() === '' || A3.trim() === '' || A4.trim() === '' || V2.trim() === '') {
            return false
        } else {
            return true
        }
    }

    function verificarValores(Aol1, Aol2, Aol3, Aol4, av2) {
        Aol1 = Number(Aol1)
        Aol2 = Number(Aol2)
        Aol3 = Number(Aol3)
        Aol4 = Number(Aol4)
        av2 = Number(av2)

        if(
            Aol1 < 0 || Aol1 > 10 ||
            Aol2 < 0 || Aol2 > 10 ||
            Aol3 < 0 || Aol3 > 10 ||
            Aol4 < 0 || Aol4 > 10 ||
            av2 < 0 || av2 > 10
        ) {
            return false
        } else {
            return true
        }
    }

// Função para  calcular nota
    function calcularNota() {

        let textAol1 = document.querySelector('#Aol1').value
        let textAol2 = document.querySelector('#Aol2').value
        let textAol3 = document.querySelector('#Aol3').value
        let textAol4 = document.querySelector('#Aol4').value
        let textAv2 = document.querySelector('#Av2').value
        let textAf = document.querySelector('#AF').value



        if(!verificarVazios(textAol1, textAol2, textAol3, textAol4, textAv2)) {
            alert('preencher todos os campos!')
            return
        }

        if(!verificarValores(textAol1, textAol2, textAol3, textAol4, textAv2)) {
            alert('digitar notas de 0 a 10!')
            return
        }
            let Aol1 = Number(textAol1)
            let Aol2 = Number(textAol2)
            let Aol3 = Number(textAol3)
            let Aol4 = Number(textAol4)
            let av1 = (Aol1 + Aol2 + Aol3 + Aol4) / 4 * 0.4
            let av2 = Number(textAv2) * 0.6
           let media = (av1 + av2)

    gabaritodenotas(av1,av2,media)

    return media
}

// Função do gabarito de notas
    function gabaritodenotas(av1, av2, notas) {
        
        // resultado de média
        let Nav1 = Number(av1)
        let Nav2 = Number(av2)
        let media = Number(notas)



        let resultMedia = document.querySelector('#resultMedia')
        resultMedia.innerHTML = `Média: ${media.toFixed(1)}`

        if(media < 7) {
            resultMedia.style.color = '#e74c3c'
        } else {
            resultMedia.style.color = '#4caf50'
        }

        // Barra de progresso
        let progresso =  document.querySelector('#mediaProgresso')
        progresso.value = media

        if(progresso.value < 7) {
            progresso.style.setProperty('--corBarra', '#e74c3c')
        } else {
            progresso.style.setProperty('--corBarra', '#4caf50')
        }

        // status de aprovação
        let situacao = document.querySelector('#situacao')

        if(media >= 7) {
            situacao.innerHTML = `<strong>Situação:</strong> Aprovado`
            situacao.style.color = '#4caf50'

            textoGabarito.textContent = `Aprovado por Média sem precisar de final.`
            textoGabarito.style.color = '#4caf50'

        } else if (media >= 4 && media < 7) {
            situacao.innerHTML = `<strong>Situação:</strong> Recuperação`
            situacao.style.color = '#e74c3c'

            textoGabarito.textContent = `Em recuperação realizar final.`
            textoGabarito.style.color = '#e74'
            
        } else {
            situacao.innerHTML = `<strong>Situação:</strong> Reprovado`
            situacao.style.color = '#e74c3c'

            textoGabarito.textContent = `Reprovado sem chance de realizar a final.`
            textoGabarito.style.color = '#e74c3c'
        }
        document.querySelector('#garitoAv1').value = Nav1.toFixed(1)
        document.querySelector('#garitoAv2').value = Nav2.toFixed(1)


    }

// Função para calcular final
    function CalcularFinal() {

        let media = calcularNota()
        let NotaAF = document.querySelector('#AF').value
        let AF = Number(NotaAF)
        let mediaFinal = (media + AF) / 2

        if(mediaFinal < 5) {
            textoGabarito.textContent = `média final é ${mediaFinal.toFixed(1)} reprovado na matéria.`
            textoGabarito.style.color = '#e74c3c'
        } else {
            textoGabarito.textContent = `Aprovado na final com média ${mediaFinal.toFixed(1)}`
        }

        document.querySelector('#garitoAF').value = AF
    }