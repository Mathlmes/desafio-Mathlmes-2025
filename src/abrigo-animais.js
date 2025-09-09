class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const brinquedo1 = brinquedosPessoa1.split(',');
    const brinquedo2 = brinquedosPessoa2.split(',');
    const ordem = ordemAnimais.split(',');

    for (const brinquedo of [...brinquedo1, ...brinquedo2]) {
        if (!this.brinquedosValidos.includes(brinquedo.trim())) {
            return { erro: 'Brinquedo inválido' };
        }
    }

    const animaisValidos = Object.keys(this.animais);
    const animaisVistos = new Set();
    for (const nomeAnimal of ordem) {
        if (!animaisValidos.includes(nomeAnimal.trim()) || animaisVistos.has(nomeAnimal.trim())) {
            return { erro: 'Animal inválido' };
        }
        animaisVistos.add(nomeAnimal.trim());
    }

    const resultados = [];
    const contadorPessoas = { pessoa1: 0, pessoa2: 0 };

    for (const nomeAnimal of ordem) {
        const infoAnimal = this.animais[nomeAnimal];
        const brinquedosAnimal = infoAnimal.brinquedos;
        const tipoAnimal = infoAnimal.tipo;
        let p1adota = false;
        let p2adota = false;

        if (tipoAnimal === 'gato') {
            let indiceBrinquedoAnimal = 0;
            for (const brinquedo of brinquedo1) {
              if (brinquedo === brinquedosAnimal[indiceBrinquedoAnimal]) {
                indiceBrinquedoAnimal++;
              }
            }
            if (indiceBrinquedoAnimal === brinquedosAnimal.length) {
              p1adota = true;
            }
            
            let indiceBrinquedoAnimal2 = 0;
            for (const brinquedo of brinquedo2) {
              if (brinquedo === brinquedosAnimal[indiceBrinquedoAnimal2]) {
                indiceBrinquedoAnimal2++;
              }
            }
            if (indiceBrinquedoAnimal2 === brinquedosAnimal.length) {
              p2adota = true;
            }
        } else if (tipoAnimal === 'jabuti') {
            if (ordem.length > 1) {
                const pessoa1TemTodos = brinquedosAnimal.every(brinquedoAnimal => brinquedo1.includes(brinquedoAnimal));
                if (pessoa1TemTodos) {
                    p1adota = true;
                }
                const pessoa2TemTodos = brinquedosAnimal.every(brinquedoAnimal => brinquedo2.includes(brinquedoAnimal));
                if (pessoa2TemTodos) {
                    p2adota = true;
                }
            }
        } else { // cão
            let indiceBrinquedoAnimal = 0;
            for (const brinquedo of brinquedo1) {
                if (brinquedo === brinquedosAnimal[indiceBrinquedoAnimal]) {
                    indiceBrinquedoAnimal++;
                }
            }
            if (indiceBrinquedoAnimal === brinquedosAnimal.length) {
                p1adota = true;
            }
            
            let indiceBrinquedoAnimal2 = 0;
            for (const brinquedo of brinquedo2) {
                if (brinquedo === brinquedosAnimal[indiceBrinquedoAnimal2]) {
                    indiceBrinquedoAnimal2++;
                }
            }
            if (indiceBrinquedoAnimal2 === brinquedosAnimal.length) {
                p2adota = true;
            }
        }

        let resultadoAnimal;
        if (p1adota && p2adota) {
            resultadoAnimal = `${nomeAnimal} - abrigo`;
        } else if (p1adota && contadorPessoas.pessoa1 < 3) {
            resultadoAnimal = `${nomeAnimal} - pessoa 1`;
            contadorPessoas.pessoa1++;
        } else if (p2adota && contadorPessoas.pessoa2 < 3) {
            resultadoAnimal = `${nomeAnimal} - pessoa 2`;
            contadorPessoas.pessoa2++;
        } else {
            resultadoAnimal = `${nomeAnimal} - abrigo`;
        }

        resultados.push(resultadoAnimal);
    }
    
    resultados.sort();

    return { lista: resultados };
  }

  constructor() {
    this.animais = {
    "Rex": { "tipo": "cão", "brinquedos": ["RATO", "BOLA"] },
    "Mimi": { "tipo": "gato", "brinquedos": ["BOLA", "LASER"] },
    "Fofo": { "tipo": "gato", "brinquedos": ["BOLA", "RATO", "LASER"] },
    "Zero": { "tipo": "gato", "brinquedos": ["RATO", "BOLA"] },
    "Bola": { "tipo": "cão", "brinquedos": ["CAIXA", "NOVELO"] },
    "Bebe": { "tipo": "cão", "brinquedos": ["LASER","RATO", "BOLA"] },
    "Loco": { "tipo": "jabuti", "brinquedos": ["SKATE", "RATO"] },
    }
    this.brinquedosValidos = ["RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"];
  }
};

export { AbrigoAnimais as AbrigoAnimais };