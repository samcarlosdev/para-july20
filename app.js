(() => {
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const toast=(msg)=>{const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)};
$("#begin").addEventListener("click",()=>{$("#intro").classList.add("out");document.body.classList.add("started");audioStart();});
const reveals=$$(".reveal");if("IntersectionObserver"in window&&!reduced){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.12});reveals.forEach(x=>io.observe(x));}else reveals.forEach(x=>x.classList.add("visible"));
addEventListener("scroll",()=>{const h=document.documentElement;$("#progressBar").style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+"%";},{passive:true});
// Photo carousel
const photos=[
["purple.webp","Roxo de outro planeta","Ela muda de cor, experimenta novos estilos e nunca deixa de ser inteiramente ela."],
["red.webp","Vermelho, sem pedir licença","Um pouquinho de ousadia, um olhar marcante e muita personalidade."],
["blue.webp","Azul, a sua cor","O azul tem tantos tons. Talvez por isso combine com alguém que tem tantos jeitos de ser."],
["teal.webp","Entre o azul e o verde","O cabelo muda, o estilo evolui, e aquela essência especial continua exatamente ali."],
["violet.webp","Um toque violeta","A garota que consegue fazer até uma ida ao espelho parecer uma sessão de fotos."],
["green-dark.webp","O charme do lado escuro","Um estilo só seu, maquiagem caprichada e toda a liberdade de ser diferente."],
["green.webp","Verde, mas não convencional","Entre acessórios, brilhos, piercings e detalhes, cada produção conta uma história."],
["makeup-art.webp","A artista do inesperado","Ela também transforma o rosto em tela. E até o terror pode se tornar uma forma de arte."],
["horror.webp","Até a escuridão vira arte","Nem toda beleza precisa ser delicada. Ela também mora na coragem de criar algo assustador."]
];
let photoIndex=0;const img=$("#galleryImage");
function setPhoto(n){photoIndex=(n+photos.length)%photos.length;const p=photos[photoIndex];img.classList.add("changing");setTimeout(()=>{img.src="../assets/images/"+p[0];img.alt=p[1];$("#photoTitle").textContent=p[1];$("#photoCaption").textContent=p[2];$("#galleryCount").textContent=String(photoIndex+1).padStart(2,"0")+" / 09";img.classList.remove("changing");},reduced?0:180);$$(".thumbs button").forEach((b,i)=>b.classList.toggle("active",i===photoIndex));}
photos.forEach((p,i)=>{const b=document.createElement("button");b.className=i===0?"active":"";b.setAttribute("aria-label","Ver foto "+(i+1));b.innerHTML=`<img src="../assets/images/${p[0]}" alt="">`;b.addEventListener("click",()=>setPhoto(i));$("#thumbs").append(b);});
$("#prevPhoto").onclick=()=>setPhoto(photoIndex-1);$("#nextPhoto").onclick=()=>setPhoto(photoIndex+1);
let sx=0;$("#gallery").addEventListener("touchstart",e=>sx=e.touches[0].clientX,{passive:true});$("#gallery").addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>45)setPhoto(photoIndex+(d<0?1:-1));},{passive:true});
// Bunny
const bunnyLines=["Pruu! Você ganhou um carinho. 🐰","A coelhinha mandou dizer que você é muito amada. ♡","*narizinho mexendo*","Ele quer um cafuné. E eu também.","Relatório: 20/10 de fofura. Sem possibilidade de recurso."];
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
["O comentário perdido","Você usava uma foto do Law. Eu vi seu comentário sobre Vito, puxei assunto e, de alguma forma, aquela conversa virou uma das minhas partes favoritas da vida. Ainda acho engraçado como uma coisa tão pequena abriu um mundo inteiro."],
["Distrito da Violência","A cópia de DBD, nossas partidas e a sua capacidade de soltar um “time ruim, nem disfarça” como se fosse análise profissional. E o “stop cry” — porque aparentemente até a derrota precisava de trilha sonora."],
["Um pacote de carinho","O caderninho, os lápis, os cards, o bottom e os adesivos de Bleach. Não era só um presente: era um pedacinho do seu cuidado chegando até mim, atravessando a distância."],
["Epic Musical","Uma daquelas noites em que a gente simplesmente fica falando, ouvindo e compartilhando coisas. Não precisa acontecer nada extraordinário quando a companhia já é a parte boa."],
["O fenômeno José","Qualquer coisa pode virar José. Não existe explicação, não existe contexto, não existe defesa. É José. E se você questionar, provavelmente também é José."],
["O Dr. Stein","Ela ainda inventa de gostar de personagem maluco, bonito e inteligente tipo o Stein… Eu tenho ciúmes? Tenho. Mas essa coelhinha perfeita continua sendo minha garota. — um certo namorado ciumento 🙄"]
];
$$(".memory-card").forEach(b=>b.addEventListener("click",()=>{const m=memories[+b.dataset.memory];$("#memoryLabel").textContent="ARQUIVO "+String(+b.dataset.memory+1).padStart(2,"0")+" / 06";$("#memoryTitle").textContent=m[0];$("#memoryText").textContent=m[1];$("#memoryDialog").showModal();}));
// Twenty appreciations: short title plus personal explanation
const twenty=[
["Sua doçura","Você tem um jeito carinhoso de tratar as pessoas, mesmo quando não percebe o quanto isso faz diferença."],
["Seus detalhes","Seu cabelo, seus estilos, suas mudanças. Cada versão tem sua própria beleza."],
["Seu olhar feliz","Tem momentos em que seus olhos entregam a felicidade antes mesmo de você falar."],
["Seu sorriso","É uma das coisas que eu queria poder ver de perto sempre que o dia pesasse."],
["Sua vergonha","Você fica toda sem jeito quando recebe elogios. E eu, obviamente, vou continuar elogiando."],
["Sua concentração","Quando você fica séria e mergulha em alguma coisa, dá para ver o quanto se importa."],
["Sua voz sonolenta","Aquela voz de quem ainda está voltando ao mundo. Eu guardaria em um potinho."],
["Sua risada","Até por mensagem ela consegue mudar o clima de um dia."],
["Sua animação","Gosto de quando você começa a explicar algo de que gosta e vai ficando cada vez mais empolgada."],
["Sua maneira de pensar","Você observa, questiona, reflete. Gosto de conhecer o caminho que sua cabeça percorre."],
["Sua compreensão","Você tenta entender o que as pessoas sentem, mesmo quando isso não é simples."],
["Sua criatividade","Você enxerga possibilidades onde muita gente só vê uma folha em branco."],
["Sua arte","Seus desenhos e maquiagens mostram talento, estudo e uma imaginação muito própria."],
["Seu jeito de amar","Você demonstra carinho nos detalhes, nas lembranças e nas pequenas escolhas."],
["Seu amor pelas crianças","Existe algo muito bonito na forma como você fala sobre ensinar e cuidar."],
["Sua alegria com fofuras","Você pode gostar de terror, mas basta um bichinho fofo para surgir outra July."],
["Sua força","Mesmo quando duvida de si, continua tentando. Isso também é coragem."],
["Sua capacidade de sentir","Você sente intensamente. Não precisa transformar isso em defeito."],
["Seus planos","Gosto de saber que você me inclui nos pensamentos sobre o que ainda podemos viver."],
["Você inteira","Não é uma característica isolada. É você — com todas as suas fases, contradições e possibilidades."]
];
const grid=$("#twentyGrid");twenty.forEach((t,i)=>{const b=document.createElement("button");b.className="twenty-card reveal";b.innerHTML=`<span>${String(i+1).padStart(2,"0")}</span><strong>${t[0]}</strong><small>abrir motivo ↗</small>`;b.onclick=()=>openTwenty(i);grid.append(b);});
let currentTwenty=0;function openTwenty(i){currentTwenty=i;const t=twenty[i];$("#twentyNumber").textContent="MOTIVO "+String(i+1).padStart(2,"0")+" / 20";$("#twentyTitle").textContent=t[0];$("#twentyText").textContent=t[1];$("#nextTwenty").textContent=i===19?"voltar ao primeiro ↺":"próximo motivo →";$("#twentyDialog").showModal();}
$("#nextTwenty").onclick=()=>openTwenty((currentTwenty+1)%20);
// Dialogs
$("#openLetter").onclick=()=>$("#letterDialog").showModal();$$("[data-close]").forEach(b=>b.onclick=()=>$("#"+b.dataset.close).close());$$("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close();}));
// Candle ending
$("#wishBtn").onclick=()=>{if($("#wishResult").hidden){$("#wishResult").hidden=false;$("#cake").classList.add("blown");$("#wishBtn").textContent="um desejo guardado ♡";confetti();}else toast("Esse desejo fica só com você. ♡");};
function confetti(){if(reduced)return;for(let i=0;i<45;i++){const s=document.createElement("i");s.style.cssText=`position:fixed;z-index:40;top:-12px;left:${Math.random()*100}vw;width:6px;height:10px;background:${["#ffe3a4","#fff0d7","#d77d65","#8b4944"][i%4]};transform:rotate(${Math.random()*180}deg);pointer-events:none;animation:fall ${2+Math.random()*2}s linear forwards`;document.body.append(s);setTimeout(()=>s.remove(),4300);}}
// soundtrack optional
const audio=$("#soundtrack");let musicReady=false;
function audioStart(){if(!audio.querySelector("source")?.getAttribute("src"))return;audio.play().then(()=>{musicReady=true;$("#musicText").textContent="pausar";}).catch(()=>toast("A trilha ainda não foi adicionada. Você pode ouvir sem ela. ♡"));}
$("#musicToggle").onclick=()=>{if(audio.paused){audioStart();}else{audio.pause();$("#musicText").textContent="trilha";}};
audio.addEventListener("play",()=>$("#musicText").textContent="pausar");audio.addEventListener("pause",()=>$("#musicText").textContent="trilha");
})();