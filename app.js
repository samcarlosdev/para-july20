(() => {
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const toast=(msg)=>{const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)};
$("#begin").addEventListener("click",()=>{$("#intro").classList.add("out");document.body.classList.add("started");audioStart();});
const reveals=$$(".reveal");if("IntersectionObserver"in window&&!reduced){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.12});reveals.forEach(x=>io.observe(x));}else reveals.forEach(x=>x.classList.add("visible"));
addEventListener("scroll",()=>{const h=document.documentElement;const range=h.scrollHeight-innerHeight;$("#progressBar").style.width=(range>0?scrollY/range*100:0)+"%";},{passive:true});
// Photo carousel
const photos=[
["purple.webp","Roxo de outro planeta","Você já teve tantas versões de cabelo que escolher uma só seria injustiça. Mas esse roxo merece abrir a nossa galeria."],
["red.webp","Vermelho, sem pedir licença","Um visual que chega antes mesmo de você falar. E eu fico aqui, todo besta, olhando."],
["blue.webp","Azul, a sua cor","O azul tem tantos tons. E você consegue fazer cada um parecer que foi feito pra você."],
["teal.webp","Entre o azul e o verde","Mais uma das suas mudanças que provam que experimentar também é um jeito bonito de ser você."],
["violet.webp","Um toque violeta","Uma das minhas versões favoritas dessa garota que nunca cabe numa caixinha."],
["green-dark.webp","O charme do lado escuro","Maquiagem, atitude e aquele contraste que combina tanto com você."],
["green.webp","Verde, mas não convencional","Você tem um talento especial pra transformar estilo em identidade."],
["makeup-art.webp","A artista do inesperado","Seu rosto também vira tela. E eu admiro a coragem e a criatividade que você coloca nisso."],
["horror.webp","Até a escuridão vira arte","Você consegue transformar até o assustador em expressão artística. Isso é muito sua cara."],
["july-extra-01.webp","Azul e verde, do seu jeito","Uma combinação de cores que parece ter saído diretamente da sua própria paleta."],
["july-extra-02.webp","Um detalhe de anime","Você, seu estilo e mais uma referência que deixa a foto com a sua personalidade."],
["july-extra-03.webp","Um instante no espelho","Daqueles registros simples que acabam guardando muito mais do que parecem."],
["july-extra-04.webp","Olhar de outra atmosfera","A maquiagem muda completamente a atmosfera. E você sabe brincar com isso."],
["july-extra-05.webp","Seu lado mais sombrio","Terror, maquiagem e criatividade. A coelhinha também sabe assustar, viu?"],
["july-extra-06.webp","Um retrato espontâneo","Sem precisar de produção enorme: você já consegue transformar uma foto em lembrança."],
["july-extra-07.webp","Roxo com personalidade","Mais uma fase, mais uma cor, mais um motivo pra eu não conseguir escolher favorita."],
["july-extra-08.webp","Arte em cada detalhe","A maquiagem e os acessórios mostram o cuidado que você coloca nas suas criações."],
["july-extra-09.webp","Vermelho aceso","Uma versão intensa, expressiva e impossível de confundir com qualquer outra pessoa."],
["july-extra-10.webp","Uma última careta","Porque nem toda foto precisa ser séria. Ainda bem que você também me mostra esse lado."],
["july-2026-01.webp","Um retrato de janeiro","Um registro seu, de uma das muitas versões que eu gosto de conhecer."],
["july-2026-02.webp","Azul em outro momento","Até nas fotos mais espontâneas, você tem um jeito muito seu de aparecer."],
["july-2026-03.webp","Vermelho de janeiro","Uma fase de cabelo vermelho que merece seu espaço nessa galeria."],
["july-2026-04.webp","Um detalhe do seu estilo","Mais um pedacinho da sua personalidade guardado em fotografia."],
["july-2026-05.webp","Um olhar marcante","Você consegue transformar até uma foto simples em uma lembrança especial."],
["july-2026-06.webp","Um instante espontâneo","Nem toda lembrança precisa de pose. Algumas são boas justamente assim."],
["july-2026-07.webp","Mais uma fase colorida","Cada mudança de cor guarda um pedacinho de uma época sua."],
["july-2026-08.webp","Uma expressão só sua","Essa é uma daquelas fotos que parecem carregar sua personalidade inteira."],
["july-2026-09.webp","Um visual diferente","Mais uma combinação de estilo que só poderia ser sua."],
["july-2026-10.webp","Um momento tranquilo","Um registro cotidiano que também merece ser lembrado."],
["july-2026-11.webp","Um retrato de abril","Mais uma versão sua que agora faz parte da nossa coleção."],
["july-2026-12.webp","Um olhar de pertinho","Eu gosto de poder guardar esses detalhes e revisitar cada fase."],
["july-2026-13.webp","No espelho","Um registro do seu dia a dia que virou parte dessa história."],
["july-2026-14.webp","Um retrato espontâneo","Mais uma foto sua que eu não queria deixar de fora."],
["july-2026-15.webp","Uma fase azul e verde","As cores mudam, os estilos mudam, e você continua sendo você."],
["july-2026-16.webp","Um detalhe diferente","Mais uma lembrança visual de uma das suas fases."],
["july-2026-17.webp","Cores e personalidade","Você experimenta e faz cada visual ter identidade própria."],
["july-2026-18.webp","Um momento de maio","Mais uma página desse álbum de fases e lembranças."],
["july-2026-19.webp","Um registro de julho","Uma lembrança de um dia que agora também tem lugar aqui."],
["july-2026-20.webp","Um momento especial","Uma foto sua que merece ficar guardada nessa coleção."],
["july-2026-22.webp","Uma versão de agosto","Mais uma das suas versões que eu gosto de revisitar."]
]
let photoIndex=0;const img=$("#galleryImage");
function setPhoto(n){photoIndex=(n+photos.length)%photos.length;const p=photos[photoIndex];img.classList.add("changing");setTimeout(()=>{img.src="assets/images/"+p[0];img.alt=p[1];$("#photoTitle").textContent=p[1];$("#photoCaption").textContent=p[2];$("#galleryCount").textContent=String(photoIndex+1).padStart(2,"0")+" / "+String(photos.length).padStart(2,"0");img.classList.remove("changing");},reduced?0:180);$$(".thumbs button").forEach((b,i)=>b.classList.toggle("active",i===photoIndex));}
photos.forEach((p,i)=>{const b=document.createElement("button");b.className=i===0?"active":"";b.setAttribute("aria-label","Ver foto "+(i+1));b.innerHTML=`<img src="assets/images/${p[0]}" alt="">`;b.addEventListener("click",()=>setPhoto(i));$("#thumbs").append(b);});
$("#prevPhoto").onclick=()=>setPhoto(photoIndex-1);$("#nextPhoto").onclick=()=>setPhoto(photoIndex+1);
let sx=0;$("#gallery").addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});$("#gallery").addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>45)setPhoto(photoIndex+(d<0?1:-1));},{passive:true});
// Bunny
const bunnyLines=["Pruu! Esse carinho foi aprovado pela coelhinha. 🐰","Recado da coelhinha: você é muito amada, viu? 💙","*narizinho mexendo* Acho que ele quer mais um cafuné.","A raposa-caçadora recomenda: proteger essa coelhinha a todo custo. 🦊","Relatório oficial: fofura fora da escala. Não cabe em planilha."];
let bunnyCount=0;$("#bunny").onclick=()=>{bunnyCount++;$("#bunny").animate([{transform:"translateY(0) rotate(0)"},{transform:"translateY(-20px) rotate(-5deg)"},{transform:"translateY(0) rotate(0)"}],{duration:500});$("#bunnyLine").textContent=bunnyLines[(bunnyCount-1)%bunnyLines.length];};
// Chess one-move puzzle: white knight f3 -> g5
const startPieces={"e1":"♔","f3":"♘","e8":"♚","g6":"♟","h7":"♟","d7":"♟"};
let pieces={...startPieces},selected=null,solved=false;
const board=$("#board"),files="abcdefgh";
function drawBoard(){board.innerHTML="";for(let r=8;r>=1;r--)for(let f=0;f<8;f++){const sq=files[f]+r,b=document.createElement("button");b.className="square "+(((f+r)%2===0)?"light":"dark");b.dataset.sq=sq;b.setAttribute("aria-label",sq+(pieces[sq]?", "+pieces[sq]:""));if(selected===sq)b.classList.add("selected");if(selected==="f3"&&sq==="g5")b.classList.add("target");b.innerHTML=pieces[sq]?`<span class="piece">${pieces[sq]}</span>`:"";b.onclick=()=>squareClick(sq);board.append(b);}}
function squareClick(sq){if(solved)return;if(selected===null){if(sq==="f3"){selected=sq;$("#chessFeedback").textContent="Boa. Agora escolha a casa de destino.";drawBoard();}else $("#chessFeedback").textContent="Escolha o cavalo branco primeiro.";return;}if(sq==="g5"&&selected==="f3"){pieces.g5=pieces.f3;delete pieces.f3;selected=null;solved=true;drawBoard();$("#chessFeedback").textContent="Movimento correto. O caminho se abriu.";$("#chessUnlock").hidden=false;$("#chessUnlock").scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});return;}if(sq==="f3"){selected="f3";drawBoard();return;}selected=null;drawBoard();$("#chessFeedback").textContent="Esse movimento não resolve o desafio. Tente outra vez.";}
drawBoard();$("#showHint").onclick=()=>{$("#chessHint").textContent="A pista final: mova o cavalo branco que começa em f3 para g5. O cavalo salta em L e pode pular outras peças.";};
$("#continueAfterChess").onclick=()=>$("#memorias").scrollIntoView({behavior:reduced?"auto":"smooth"});
// Memory cards
const memories=[
["O comentário perdido","Você estava com a foto do Law, comentou sobre o Vito e eu fui puxar assunto. Olha o tamanho da confusão boa que um comentário conseguiu arrumar na minha vida KKKKK. Às vezes eu penso nisso e ainda acho muito doido que a gente tenha começado assim. E, sinceramente? Ainda bem que eu respondi."],
["Distrito da Violência","Distrito da Violência, a cópia de DBD, nossas partidas e aquele grupo que estava jogando com a gente mandando um “time ruim, nem disfarça” KKKKK. E o “stop cry”... até hoje essas frases me fazem lembrar de como a gente consegue transformar uma partida em uma memória nossa."],
["Um pacote de carinho","O caderninho, os lápis, os cards, o bottom e os adesivos de Bleach. Eu lembro desse carinho porque não foi só receber coisas: foi sentir você pensando em mim e preparando cada detalhe, mesmo com tantos quilômetros entre a gente. Guardei esse gesto com muito carinho."],
["Epic Musical","Epic Musical e aquelas conversas em que a gente vai compartilhando o que gosta. Eu gosto dessas horas porque não preciso de um acontecimento gigantesco pra ficar feliz. Às vezes só estar ali com você, ouvindo e comentando as coisas, já deixa a noite muito melhor."],
["O fenômeno José","Qualquer coisa pode virar José. Não existe explicação, não existe contexto e muito menos defesa. É José e pronto KKKKK. A gente provavelmente conseguiria transformar uma conversa completamente séria em alguma variação desse nome. E eu amo essas besteiras que só fazem sentido pra gente."],
["O Dr. Stein","Confesso que não gosto muito dessa sua admiração pelo Dr. Stein. Sei que ele é importante para você, mas não consigo evitar certo incômodo quando percebo o quanto gosta dele. Talvez seja ciúme, talvez seja simplesmente não gostar de ter que dividir sua atenção. De qualquer forma, espero que saiba que não pretendo perder meu lugar tão facilmente."]
];
$$(".memory-card").forEach(b=>b.addEventListener("click",()=>{const m=memories[+b.dataset.memory];$("#memoryLabel").textContent="ARQUIVO "+String(+b.dataset.memory+1).padStart(2,"0")+" / 06";$("#memoryTitle").textContent=m[0];$("#memoryText").textContent=m[1];$("#memoryDialog").showModal();}));
// Twenty appreciations: short title plus personal explanation
const twenty=[
["Sua doçura","Você tem um jeito muito seu de cuidar das pessoas. Às vezes acho que nem percebe o quanto um gesto pequeno seu consegue fazer diferença."],
["Seus cabelos e estilos","Azul, verde, roxo, vermelho… Você muda, experimenta, inventa e continua sendo a minha garota em cada versão. Eu realmente não conseguiria escolher uma favorita."],
["Seu olhar","Tem vezes em que eu queria estar aí só pra olhar pra você de pertinho e ver suas expressões sem depender de uma tela."],
["Seu sorriso","Eu gosto do jeito que seu sorriso aparece nas conversas e muda o clima de tudo. Queria colecionar esses momentos ao vivo."],
["Sua vergonha","Você fica toda sem jeito quando recebe elogio. E eu acho isso uma graça — então já sabe que não vou parar de elogiar."],
["Sua concentração","Quando você mergulha em alguma coisa e fica focada, dá pra perceber o quanto aquilo importa pra você. Eu admiro esse seu lado."],
["Sua voz sonolenta","Aquela voz de quem ainda está acordando… Eu queria estar perto pra te dar bom dia, fazer carinho e ouvir você reclamar mais cinco minutinhos."],
["Sua risada","Até por mensagem eu consigo imaginar sua risada. E, quando você começa, muitas vezes eu acabo rindo também."],
["Sua empolgação","Gosto quando você começa a falar de algo que ama e vai ficando cada vez mais animada. Eu poderia ficar ouvindo por muito tempo."],
["Sua cabeça curiosa","Você observa, questiona e pensa nas coisas. Gosto de conversar com você porque sempre descubro um jeito novo de enxergar alguma coisa."],
["Sua empatia","Você tenta compreender o que as pessoas sentem. Eu admiro esse cuidado, mas também quero que lembre de ter esse mesmo carinho consigo."],
["Sua criatividade","Você desenha, cria maquiagens e encontra possibilidades em tudo: em um novo visual, nas histórias que a gente constrói, nos personagens que acabam sendo nossos e em tantas outras ideias que só poderiam sair da sua cabeça. Não diminua isso nunca."],
["Sua arte","Seus desenhos e suas maquiagens mostram uma parte muito bonita de você. Eu gosto de ver o quanto sua imaginação consegue ganhar forma."],
["Seu jeito de demonstrar amor","Você guarda detalhes, lembra de coisas e encontra maneiras de demonstrar carinho. Eu percebo essas coisas, meu bem."],
["Seu sonho de ensinar","Eu gosto de ver o quanto a Pedagogia importa pra você. Consigo imaginar a professora que ainda vai se tornar, e torço muito por esse caminho."],
["Sua mistura improvável","Você consegue gostar de coelhinhos e de terror, de coisas delicadas e de atmosferas sombrias. Essa mistura é tão sua que eu nem tentaria explicar."],
["Sua força","Mesmo quando bate insegurança, você continua tentando. Não precisa ser forte o tempo inteiro pra eu admirar você."],
["Sua intensidade","Você sente as coisas de verdade. Não quero que pense que precisa esconder isso ou se diminuir pra caber nas expectativas dos outros."],
["Os sonhos que divide comigo","Gosto quando você fala do que quer viver, estudar, conhecer e construir. Quero estar por perto pra acompanhar suas conquistas e dividir as minhas com você."],
["Você inteira","Eu te amo. Eu te amo por inteiro. Eu te amo nos detalhes, nas manias, nas fases que mudam e nas que permanecem. Eu te quero. Quero você perto. Quero sua voz, seu abraço, seu carinho. Quero dividir meus dias com você. Eu preciso de você na minha vida. Preciso da sua presença, da sua companhia, de poder olhar para você e saber que estamos juntos. Eu te amo quando estamos perto e quando a saudade aperta. Eu te quero nos dias fáceis e nos difíceis. Quero você nos meus planos, nas minhas escolhas e no futuro que imagino. Eu preciso de você. Não como uma vontade passageira, mas como alguém que escolho amar e ter ao meu lado. Eu te amo. Eu te quero. Eu preciso de você. É você. Continua sendo você."]
]
const grid=$("#twentyGrid");twenty.forEach((t,i)=>{const b=document.createElement("button");b.className="twenty-card reveal visible";b.innerHTML=`<span>${String(i+1).padStart(2,"0")}</span><strong>${t[0]}</strong><small>abrir motivo ↗</small>`;b.onclick=()=>openTwenty(i);grid.append(b);});
let currentTwenty=0;function openTwenty(i){currentTwenty=i;const t=twenty[i];$("#twentyNumber").textContent="MOTIVO "+String(i+1).padStart(2,"0")+" / 20";$("#twentyTitle").textContent=t[0];$("#twentyText").textContent=t[1];$("#nextTwenty").textContent=i===19?"voltar ao primeiro ↺":"próximo motivo →";$("#twentyDialog").showModal();}
$("#nextTwenty").onclick=()=>openTwenty((currentTwenty+1)%20);
// Dialogs
$("#openLetter").onclick=()=>$("#letterDialog").showModal();$$("[data-close]").forEach(b=>b.onclick=()=>$("#"+b.dataset.close).close());$$("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close();}));
// Candle ending
$("#wishBtn").onclick=()=>{if($("#wishResult").hidden){$("#wishResult").hidden=false;$("#cake").classList.add("blown");$("#wishBtn").textContent="um desejo guardado ♡";confetti();}else toast("Esse desejo fica só com você. ♡");};
function confetti(){if(reduced)return;for(let i=0;i<45;i++){const s=document.createElement("i");s.style.cssText=`position:fixed;z-index:40;top:-12px;left:${Math.random()*100}vw;width:6px;height:10px;background:${["#ffe3a4","#fff0d7","#d77d65","#8b4944"][i%4]};transform:rotate(${Math.random()*180}deg);pointer-events:none;animation:fall ${2+Math.random()*2}s linear forwards`;document.body.append(s);setTimeout(()=>s.remove(),4300);}}
// soundtrack optional
const audio=$("#soundtrack");let musicReady=false;
function audioStart(){if(!audio.querySelector("source")?.getAttribute("src"))return;audio.play().then(()=>{musicReady=true;$("#musicText").textContent="pausar";}).catch(()=>toast("Não consegui iniciar a trilha agora. Toque no botão ♫ para tentar novamente. ♡"));}
$("#musicToggle").onclick=()=>{if(audio.paused){audioStart();}else{audio.pause();$("#musicText").textContent="trilha";}};
audio.addEventListener("play",()=>$("#musicText").textContent="pausar");audio.addEventListener("pause",()=>$("#musicText").textContent="trilha");
})();