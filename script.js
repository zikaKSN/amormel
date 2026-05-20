const botaoNao = document.getElementById("nao");
const botaoSim = document.getElementById("sim");
const mensagem = document.getElementById("mensagem");

function moverBotao() {

    const maxX = window.innerWidth - botaoNao.offsetWidth;
    const maxY = window.innerHeight - botaoNao.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    botaoNao.style.position = "absolute";
    botaoNao.style.left = `${x}px`;
    botaoNao.style.top = `${y}px`;
}

// PC
botaoNao.addEventListener("mouseenter", moverBotao);

// Celular
botaoNao.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moverBotao();
});

botaoSim.addEventListener("click", () => {
    mensagem.innerHTML = `
        💖 AAAAAAA 💖 <br><br>
        Amor, eu prometo que se você realmente se entregar e me amar de verdade, eu vou te amar mais do que tudo nesse mundo. <br><br>
        Meu bem, saiba que você realmente é a pessoa mais importante da minha vida, eu realmente estou disposto a fazer de tudo por ti vida💖<br>
        Vida, muito obrigado por me aceitar novamente em sua vida, realmente esses ultimos dias tem sido muito dificeis para mim, mas eu prometo que vou me esforçar ao máximo para te fazer feliz, e te amar cada dia mais. <br>
        Meu amor, minha Mel, só preciso que você realmente prometa de coração que nunca vai fazer nada errado comigo, pois realmente saber oque você fez comigo me deixou muito triste, e eu realmente não quero passar por isso de novo, mas se você realmente me prometer que nunca mais vai fazer nada errado comigo, eu prometo que vou te amar cada dia mais, e vou fazer de tudo para te fazer feliz. <br><br>
        saiba que mesmo que eu tenha me magoado muito com oque você fez, eu realmente te amo muito, e eu realmente quero passar o resto da minha vida com você, e eu realmente quero ser feliz ao seu lado, e eu realmente quero te fazer feliz, e eu realmente quero te amar cada dia mais. <br><br>
        Minha vida, ME DESCULPA pela pessoa lixo que fui contigo, eu realmente me arrependi profundamente disso, mas quero que sabia que eu nunca fiz nada errado, que eu nunca deixei de te amar e que de verdade, eu estou disposto a fazer de tudo por ti e estou disposto e dedicado a te dar todo amor do mundo e tudo do melhor pra ti sempre...💖<br><br>
        Meu benzinho, saiba que eu realmente quero que a gente volte a ser feliz como antes, mas quero que também saiba que oque aconteceu, realmente vai doer muito em mim, por muito tempo...<br><br>
        Mas independente de tudo, eu me arrependi do lixo que fui contigo, eu corri atras, e agora que pude receber uma segunda chance, eu prometo que vai ser a melhor de nossas vidas, pois realmente estou muito disposto e prometo que vou MUDAR e me esforçar muito para fazer tudo por ti💖<br><br>
        Mas mor, eu realmente preciso saber de você, está realmente disposta a dar o seu melhor por mim também? Está realmente disposta a me amar de verdade, e a se entregar de verdade pra mim? Está realmente disposta a me fazer feliz, e a ser feliz ao meu lado? Está realmente disposta a me amar cada dia mais, e a me fazer feliz cada dia mais? Está realmente disposta a ser minha namorada de verdade, e a ser minha esposa de verdade? Está realmente disposta a passar o resto da sua vida comigo, e a ser feliz ao meu lado pro resto da vida? <br><br>
        Se você realmente prometer pra mim que está disposta a fazer isso por mim, eu prometo por toda minha vida, EU VOU TE AMAR DE VERDADE, TE AMAR MUITO E FAZER TUDO POR TI, TUDO PRA TE FAZER FELIZ, VOU TE AMAR MUITO AMOR💖💖💖💖💖<br><br>
        Meu maior sonho, é que você realmente esteja disposta a tudo isso, e principalmente amor, não me machuque com coisas erradas denovo, desculpa falar disso denovo, mas realmente doeu, e depois disso eu realmente vou passar todos os dias com medo disso acontecer de novo, e talvez eu nem saber... É uma pena e muito triste pra mim saber que você fez aquilo que eu mais temia né, mas eu, mesmo muito decepcionado, nao te culpo por nada eu reconheço que a culpa foi minha... Só me prometa que isso nunca mais vai acontecer ta? eu quero realmente confiar em ti pra sempre mor... <br><br>
        Por favor, eu te peço do fundo do meu coração, NÃO ERRA COMIGO AMOR, EU TE AMO MUITO E NÃO QUERO SENTIR TODA ESSA DOR DENOVO...<br><br>
        Bem amor, acho que você deve ter cansado de ler coisas minhas né, enfim, espero que tenha gostado, eu realmente passei a noite dedicando esse site a você, mesmo sendo muito simples, eu fiz sem nenhuma ajuda, então realmente foi dificil, mas como eu disse, eu estou disposto a fazer tudo por ti, inclusive, demonstrar o tanto que eu realmente te quero e o tanto que tu é importante pra mim, e se você prometer tudo isso que te pedi, eu também prometo amor, eu prometo que nunca vou errar contigo, nunca vou fazer você se magoar, prometo que vou mudar por ti e nao vou mais ter aquele ciume chato, prometo que do fundo do meu coração, EU NÃO VOU TE LARGAR NUNCA MAIS, EU VOU REALMENTE TE AMAR DE VERDADE, SEMPRE E PARA SEMPRE💖💖💖💖<br><br>
        Enfim, meu amor, espero que tenha gostado, e espero também que esteja realmente disposta a me amar de verdade... Muito obrigado por ter me dado essa segunda chance, muito obrigado por ter me aceitado na sua vida denovo, EU PROMETO QUE VOU FAZER VALER A PENA AMOR💖<br><br>
        MUITO OBRIGADO POR TUDO AMOR, SAIBA QUE SE DEPENDER DE MIM, VAMOS VIVER UMA VIDA INCRIVEL JUNTOS, ESPERO QUE VOCÊ REALMENTE ME AME E QUEIRA ISSO TAMBÉM...💖<br><br>
        EU TE AMO MUITO MINHA MEL, MINHA NAMORADA, MINHA VIDA, MINHA FUTURA ESPOSA, MINHA RAINHA, MINHA DEUSA, MINHA TUDO, PESSOA QUE EU MAIS AMO NO MUNDO E VOU AMAR PRA SEMPRE, MINHA PRINCESA, MINHA VIDA TODINHA, MINHA GAROTA...
        EU TE AMOOOOOOOOO MUUUUITOOOO MEU AMOOOOOR, TU É E VAI SER PRA SEMPRE MINHA VIDAAAAAAAA, POR FAVOR NAO APRONTA NADA AMOR, VOCÊ SABE MEU MEDO DISSO, E AGORA EM DOBRO...<br><br><br>
        EU TE AMOOOOOOOOO INFINITAMENTE MEU AMOOOOOOR, TU É PERFEITAAAAAAAA, EU TE AMOOOOOOOOOO MUUUUITOOOOO AMOR DA MINHA VIDAAAAAAA<br><br>
        ❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️❤️
        <br><br>
    `;
});