import React, { useState, useEffect } from 'react';
import { useQueue } from '../context/QueueContext';

// List of standard high-fidelity funny waitroom thoughts to keep users entertained!
const FUNNY_PHRASES = [
  "Essa fila tá mais lenta que tartaruga manca! 🐢",
  "Pelo menos a música do Waitroom é braba! 😎🎧",
  "Quem aí quer dividir uma pizza enquanto espera? 🍕",
  "A minha bateria tá em 3%... socorro! 🔌🔋",
  "Será que dá tempo de tomar um banho e voltar? 🚿",
  "Já zerei o jogo de guitarra umas 5 vezes! 🎸🔥",
  "Esperando na fila, mas já parcelando o look em 12x! 💸",
  "Só saio daqui com meu ingresso premium na mão! 🎫🚀",
  "Alguém me dá um abraço pra passar a ansiedade? 🥺",
  "Se eu der F5 a fila anda ou eu choro? 😭😭",
  "Atenção: o último da fila paga o refri! 🥤🎉",
  "Se organizar direitinho, todo mundo entra! 🫂",
  "FilaVibe tá animada hoje, hein! 🥳💃",
  "Meu coração bate no ritmo dos lasers do Alok! ⚡️",
  "Ansiedade nível: checando o lugar na fila a cada 2s! 👀",
  "Dizem que quem espera sempre alcança... ou vira estátua! 🗿",
  "Só vim pelo show, mas vou ficar pela comunidade da fila! 🫶",
  "Cambistas, nem tentem! Aqui a segurança é braba! 👮‍♂️🛑",
  "Tô me sentindo no vestibular de tanta tension! 📝🤯",
  "Acho que vi o vocalista passando ali atrás! 🎤😮",
  "Será que o ingresso da pista vem com direito a chorar no ombro do vizinho? 🥲",
  "Amigo, guarda meu lugar? Vou só ali comprar uma coxinha de R$25! 🍗",
  "Nível de paciência: Budista em dia de folga. 🧘‍♂️✨",
  "Minha bateria social já acabou, mas a da fila tá 100%! 🔋💃",
  "Quem mais tá atualizando o extrato bancário por puro masoquismo? 💳💸",
  "Alguém me belisca pra ver se não tô sonhando com o ingresso esgotado? 😴⚠️",
  "Se a vida te der uma fila virtual, jogue FilaVibe Guitar! 🎸🤘",
  "Bebam água! Hidratação na fila é lei! 💧🥤",
  "Será que se eu cantar 'Yellow' bem alto a fila anda mais rápido? 💛🎤",
  "Se eu conseguir comprar, prometo que não reclamo da fatura! (mentira) 🤫🏦",
  "Se der tela azul agora eu entro em modo de pane! 💻💥",
  "A fila anda devagar para que a gente possa apreciar a obra de arte que somos. 💅",
  "Cadê o carrinho de churros oficial da fila virtual? 🥖😋",
  "Vibe do dia: Ansioso com estilo e copo na mão! 🍹✨",
  "Pelo menos aqui não tem sol quente nem empurra-empurra! 🏠☀️",
  "Meu dedo indicador já tá calejado de tanto clicar nos bonequinhos! 👆😂",
  "Atenção: Proibido dormir na fila virtual! Acorda, xará! ⏰👀",
  "Minhas economias foram pro espaço, mas minha alma vai pro show! 🌌💸",
  "Será que o Allianz Parque tem espaço pra minha ansiedade? 🏟️📈",
  "Meu dog tá me olhando como se eu fosse louco pulando na frente do PC. 🐶🤪",
  "Fila virtual é igual montanha-russa: dá frio na barriga, mas no fim vale a pena! 🎢",
  "A paciência é uma virtude que eu definitivamente não tenho hoje! 😤⏳",
  "Pedi um sinal pro universo e a fila andou 2 posições! Obrigado, cosmos! ✨🪐",
  "Tô mais focado nessa compra do que na minha carreira profissional. 📈🤓",
  "Quem aí vai de pista e quem vai de camarote? (Eu vou de divido no cartão!) 🎫💳",
  "Alô produção! Libera mais um lote aí pra salvar o semestre! 🙏🎟",
  "Se eu ganhar o ingresso, a janta hoje é miojo com estilo! 🍜⭐",
  "Gente, cuidado com o ghost-click no jogo! Apenas as notas perdidas tiram vida! 🎸❌",
  "Acho que a pessoa da minha frente na fila parou pra tirar uma soneca. 😴💤",
  "Essa fila virtual tá mais disputada que vaga de estacionamento no centro! 🚗🏢",
  "Vou fazer uma playlist só com as músicas da fila! 🎶📁",
];

const EMOJI_POOL = ["🎵", "🎸", "⚡️", "🔥", "🎉", "✨", "😂", "🎫", "🚀", "🕺", "💃", "🥳", "🎟", "💖", "💤", "👑"];

interface AvatarReaction {
  jump: boolean;
  spin: boolean;
  shake: boolean;
  sleep: boolean;
  heart: boolean;
  rock: boolean;
  phrase: string;
  emojis: { char: string; angle: number; delay: number }[];
  customColor: string;
  customColorHead: string;
}

const QueueMonitor: React.FC = () => {
  const {
    selectedShow,
    queuePosition,
    queueTotal,
    waitTimeMin,
    proceedToCheckout,
    leaveQueue
  } = useQueue();

  // State to track reaction properties for each avatar ID
  const [reactions, setReactions] = useState<Record<number, AvatarReaction>>({});
  
  // Patience Points Gamification
  const [patiencePoints, setPatiencePoints] = useState<number>(0);
  const [achievement, setAchievement] = useState<string>("Iniciante da Fila 🟢");

  // Track elapsed time in seconds once queuePosition becomes 1
  const [secAtFirstPlace, setSecAtFirstPlace] = useState<number>(0);

  if (!selectedShow) return null;

  // Calculate queue progress percentage
  const progressPercent = Math.min(100, Math.max(0, ((312 - queuePosition) / 311) * 100));

  // Avatars array
  const avatars = [
    { id: 1, posOffset: -12, animClass: 'avatar-animated-1' },
    { id: 2, posOffset: -7, animClass: 'avatar-animated-2' },
    { id: 3, posOffset: -3, animClass: 'avatar-animated-3' },
    { id: 4, posOffset: 0, isUser: true, animClass: 'avatar-animated-4' }, // THE USER
    { id: 5, posOffset: 4, animClass: 'avatar-animated-1' },
    { id: 6, posOffset: 8, animClass: 'avatar-animated-2' },
    { id: 7, posOffset: 15, animClass: 'avatar-animated-3' },
    { id: 8, posOffset: 23, animClass: 'avatar-animated-4' },
    { id: 9, posOffset: 31, animClass: 'avatar-animated-1' }
  ];

  // Track time at first place
  useEffect(() => {
    let interval: any = null;
    if (queuePosition === 1) {
      interval = setInterval(() => {
        setSecAtFirstPlace(prev => prev + 1);
      }, 1000);
    } else {
      setSecAtFirstPlace(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [queuePosition]);

  // Contextual phrases based on queue position and time spent on first place
  const getContextualPhrases = (): string[] => {
    if (queuePosition === 1) {
      if (secAtFirstPlace > 12) {
        // Impatient/Angry funny phrases if user is stalling
        return [
          "VAI DORMIR NO PONTO? COMPRA LOGO! 😤",
          "Tem gente esperando aqui atrás, ô lerdo! 😾🎒",
          "Clica logo nesse botão ou eu vou passar na frente! 🏃‍♂️⚡️",
          "Está escolhendo a poltrona pelo satélite? COMPRA! 🛰️😠",
          "A fila andou a vida inteira pra você travar na bilheteria?! 🤦‍♂️💨",
          "SOU EU QUE VOU PASSAR NA SUA FRENTE! Sai da frente! 🤬",
          "Se você não quer o ingresso, me dá! 🎫💸",
          "Minha paciência já esgotou faz tempo! COMPRA LOGO! 😠💣",
          "Alguém tira esse lerdo do computador! 🖥️😭",
          "Eu tenho show pra assistir e ingresso pra pegar, anda! 😤🛒"
        ];
      } else {
        // Celebrating that the user's turn has arrived!
        return [
          "CONSEGUIU! VAI LÁ COMPRAR! 🎉🎉",
          "Sua vez! Não vacila! 🎫🚀",
          "Uhuuu! É a nossa vez! 🥳💃",
          "Vai, clica em comprar! 🤩✨",
          "Não esquece de comprar o meu também! 😂🫂",
          "Sua vez chegou! Rápido! 🏃‍♂️💨",
          "Histórico! O ingresso é seu! 🏆🌟",
          "Vai levar o premium né? 👑",
          "Estou chorando de emoção por você! 🥺🎉",
          "Nossa vez chegou, vai que vai! 🎫🔥"
        ];
      }
    } else if (queuePosition <= 15) {
      // Excited/Almost there phrases
      return [
        "TÁ CHEGANDO! Quase a nossa vez! 🤩⚡️",
        "Prepara o cartão de crédito! 💳🔥",
        "Nossa, a ansiedade tá batendo forte agora! 📈🥺",
        "Olha lá, estamos na boca do gol! 🏟️✨",
        "Vai ser épico demais, meu Deus! 🎤🥳",
        "Já tô com o mouse posicionado no botão! 🖱️🚀",
        "Quem aí tá com o coração saindo pela boca? ❤️😮",
        "Falta super pouco! Prepara as cordas vocais! 🗣️🎶",
        "Estamos quase na bilheteria virtual! 🎫🏢",
        "A emoção tá a mil por hora! 🤩🎢"
      ];
    } else {
      // Standard funny pool
      return FUNNY_PHRASES;
    }
  };

  // Sync general celebration when it becomes user's turn
  useEffect(() => {
    if (queuePosition === 1 && secAtFirstPlace === 0) {
      // Trigger instant simultaneous celebration jump for ALL queue avatars!
      const celebration: Record<number, AvatarReaction> = {};
      avatars.forEach(av => {
        celebration[av.id] = {
          jump: true,
          spin: av.id % 2 === 0,
          shake: false,
          sleep: false,
          heart: true,
          rock: false,
          phrase: av.isUser ? "MINHA VEZ! 🥳🎉" : "SUA VEZ! VAI! 🎉",
          emojis: [
            { char: "🎉", angle: -25, delay: 0 },
            { char: "✨", angle: 25, delay: 100 },
            { char: "🎫", angle: 0, delay: 200 }
          ],
          customColor: "linear-gradient(135deg, #a855f7 0%, #ec4899 100%)",
          customColorHead: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)"
        };
      });
      setReactions(celebration);

      // Revert back to normal after 3.2 seconds
      const timeout = setTimeout(() => {
        setReactions({});
      }, 3200);

      return () => clearTimeout(timeout);
    }
  }, [queuePosition]);

  const handleAvatarClick = (id: number, isAuto: boolean = false) => {
    // Check if avatar is already reacting (ignore click to prevent double animations)
    if (reactions[id] && !isAuto) return;

    const phrasesList = getContextualPhrases();
    const phrase = phrasesList[Math.floor(Math.random() * phrasesList.length)];
    
    // Choose random floating emojis
    const numEmojis = Math.floor(Math.random() * 3) + 4;
    const emojis = Array.from({ length: numEmojis }).map((_, idx) => ({
      char: EMOJI_POOL[Math.floor(Math.random() * EMOJI_POOL.length)],
      angle: Math.floor(Math.random() * 90) - 45,
      delay: idx * 90,
    }));

    // Neon color gradients
    const headGradients = [
      { start: "#ff9a9e", end: "#fecfef" },
      { start: "#a1c4fd", end: "#c2e9fb" },
      { start: "#84fab0", end: "#8fd3f4" },
      { start: "#f6d365", end: "#fda085" },
      { start: "#cd9cf2", end: "#f6f3ff" },
      { start: "#f857a6", end: "#ff5858" },
      { start: "#ff0844", end: "#ffb199" },
      { start: "#182848", end: "#4b6cb7" },
    ];
    const bodyGradients = [
      { start: "#f6f3ff", end: "#7f00ff" },
      { start: "#4facfe", end: "#00f2fe" },
      { start: "#11998e", end: "#38ef7d" },
      { start: "#ff5e62", end: "#ff9966" },
      { start: "#ec4899", end: "#f43f5e" },
      { start: "#f59e0b", end: "#d97706" },
      { start: "#a855f7", end: "#e0f7fa" },
      { start: "#00c6ff", end: "#0072ff" },
    ];

    const idx = Math.floor(Math.random() * headGradients.length);
    const customColorHead = `linear-gradient(135deg, ${headGradients[idx].start} 0%, ${headGradients[idx].end} 100%)`;
    const customColor = `linear-gradient(135deg, ${bodyGradients[idx].start} 0%, ${bodyGradients[idx].end} 100%)`;

    // Choose movement style
    const rand = Math.random();
    const jump = rand < 0.28;
    const spin = rand >= 0.28 && rand < 0.48;
    const shake = rand >= 0.48 && rand < 0.65;
    const sleep = rand >= 0.65 && rand < 0.76;
    const heart = rand >= 0.76 && rand < 0.88;
    const rock = rand >= 0.88;

    // Impatience override: if they are stalling, avatars will SHAKE/JUMP with anger!
    const isAngry = queuePosition === 1 && secAtFirstPlace > 12;
    const finalJump = isAngry ? true : jump;
    const finalShake = isAngry ? true : shake;
    const finalSleep = isAngry ? false : sleep;

    // Trigger reaction
    setReactions(prev => ({
      ...prev,
      [id]: {
        jump: finalJump,
        spin: isAngry ? false : spin,
        shake: finalShake,
        sleep: finalSleep,
        heart: isAngry ? false : heart,
        rock: isAngry ? false : rock,
        phrase: finalSleep ? "Zzz... 😴" : heart ? "Amo essa banda! 💖" : rock ? "Rock n' Roll! 🤘🔥" : phrase,
        emojis: finalSleep ? [{ char: "💤", angle: 10, delay: 0 }, { char: "💤", angle: 25, delay: 200 }, { char: "😴", angle: -15, delay: 400 }] : heart ? [{ char: "💖", angle: -10, delay: 0 }, { char: "💘", angle: 20, delay: 150 }, { char: "🥰", angle: 0, delay: 300 }] : emojis,
        customColor: isAngry ? "linear-gradient(135deg, #ef4444 0%, #7f1d1d 100%)" : customColor, // Angry Red neon!
        customColorHead: isAngry ? "linear-gradient(135deg, #fca5a5 0%, #ef4444 100%)" : customColorHead,
      }
    }));

    // Patience points increment if clicked by user!
    if (!isAuto) {
      setPatiencePoints(prev => {
        const nextPoints = prev + 10;
        if (nextPoints >= 400) setAchievement("Lenda do FilaVibe 👑🔥");
        else if (nextPoints >= 250) setAchievement("Campeão da Espera 🏆");
        else if (nextPoints >= 120) setAchievement("Sobrevivente do Crédito 💳");
        else if (nextPoints >= 50) setAchievement("Zen da Fila 🧘‍♂️");
        return nextPoints;
      });
    }

    // Reset reaction state back to standard after 2.5 seconds
    setTimeout(() => {
      setReactions(prev => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }, 2500);
  };

  // Autoplay Spontaneous Reactions (Staggered every 2.6 seconds for ultra-dynamic chats!)
  useEffect(() => {
    const interval = setInterval(() => {
      // Pick a random avatar index that is not currently reacting
      const activeIds = avatars.map(a => a.id);
      const availableIds = activeIds.filter(id => !reactions[id]);
      
      if (availableIds.length > 0) {
        const randomId = availableIds[Math.floor(Math.random() * availableIds.length)];
        handleAvatarClick(randomId, true);
      }
    }, 2600);

    return () => clearInterval(interval);
  }, [reactions]);

  // SVG representation of a premium minimalist 3D avatar with glows
  const renderAvatarSVG = (isUser: boolean, animClass: string, avatarId: number) => {
    const reaction = reactions[avatarId];
    
    let jumpClass = "";
    if (reaction?.jump) {
      jumpClass = "animate-[bounce_0.6s_infinite]";
    } else if (reaction?.spin) {
      jumpClass = "animate-[spin_1s_ease-in-out]";
    } else if (reaction?.shake) {
      jumpClass = "animate-[shake_0.25s_infinite]";
    } else if (reaction?.sleep) {
      jumpClass = "opacity-75 origin-bottom rotate-12 transition-all";
    } else if (reaction?.heart) {
      jumpClass = "scale-110 animate-[pulse_0.8s_infinite]";
    } else if (reaction?.rock) {
      jumpClass = "animate-[bounce_0.3s_infinite] origin-bottom -skew-x-3";
    }

    const glowClass = isUser
      ? 'drop-shadow-[0_0_12px_rgba(170,240,209,0.7)]'
      : reaction?.customColor
      ? reaction.customColor.includes("#ef4444")
        ? 'drop-shadow-[0_0_12px_rgba(239,68,68,0.75)] animate-pulse'
        : 'drop-shadow-[0_0_12px_rgba(236,72,153,0.7)]'
      : 'drop-shadow-[0_0_4px_rgba(251,255,250,0.1)]';

    const headFill = reaction ? `url(#head-grad-custom-${avatarId})` : `url(#head-grad-${isUser ? 'user' : 'other'})`;
    const bodyFill = reaction ? `url(#body-grad-custom-${avatarId})` : `url(#body-grad-${isUser ? 'user' : 'other'})`;

    return (
      <svg
        className={`w-16 h-16 ${glowClass} ${animClass} ${jumpClass} transition-all duration-300 transform hover:scale-110 active:scale-90`}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Head Sphere */}
        <circle cx="32" cy="20" r="12" fill={headFill} />
        {/* Body Capsule with 3D slope */}
        <path
          d="M12 50C12 40.0589 20.0589 32 30 32H34C43.9411 32 52 40.0589 52 50V54H12V50Z"
          fill={bodyFill}
        />
        
        {/* Gradients */}
        <defs>
          {reaction && (
            <>
              <linearGradient id={`head-grad-custom-${avatarId}`} x1="20" y1="8" x2="44" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor={reaction.customColor.includes("#ef4444") ? "#ef4444" : "#ec4899"} />
              </linearGradient>
              <linearGradient id={`body-grad-custom-${avatarId}`} x1="12" y1="32" x2="52" y2="54" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={reaction.customColor.includes("#ef4444") ? "#ef4444" : "#ff5858"} />
                <stop offset="100%" stopColor={reaction.customColor.includes("#ef4444") ? "#7f1d1d" : "#7f00ff"} />
              </linearGradient>
            </>
          )}
          <linearGradient id="head-grad-user" x1="20" y1="8" x2="44" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fbfffa" />
            <stop offset="50%" stopColor="#aaf0d1" />
            <stop offset="100%" stopColor="#2a6f57" />
          </linearGradient>
          <linearGradient id="head-grad-other" x1="20" y1="8" x2="44" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#bfc9c2" />
            <stop offset="100%" stopColor="#323633" />
          </linearGradient>
          
          <linearGradient id="body-grad-user" x1="12" y1="32" x2="52" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#aaf0d1" />
            <stop offset="100%" stopColor="#00513b" />
          </linearGradient>
          <linearGradient id="body-grad-other" x1="12" y1="32" x2="52" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#323633" />
            <stop offset="100%" stopColor="#191c1a" />
          </linearGradient>
        </defs>
      </svg>
    );
  };

  return (
    <div className="w-full flex flex-col space-y-6 text-left">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div>
          <h2 className="font-montserrat font-extrabold text-2xl tracking-tight text-primary">
            FilaVibe: Fila Virtual Inteligente
          </h2>
          <p className="text-xs text-on-surface-variant font-inter uppercase tracking-widest mt-0.5">
            Fila Virtual Inteligente para compra de ingressos
          </p>
        </div>

        {/* patience points badge */}
        {patiencePoints > 0 && (
          <div className="bg-surface-container-high px-3 py-1.5 border border-outline-variant/30 rounded-xl flex items-center gap-2 animate-[fadeSlideIn_0.3s_ease-out_forwards] shadow-lg">
            <span className="text-xs">🧘‍♂️</span>
            <div className="text-[10px] font-inter">
              <span className="text-on-surface-variant uppercase font-bold tracking-widest">Paciência:</span>
              <span className="font-montserrat font-extrabold text-primary ml-1.5">{patiencePoints} pts</span>
            </div>
            <span className="text-[9px] bg-primary-container text-surface px-1.5 py-0.5 rounded font-bold ml-1 font-montserrat uppercase">
              {achievement}
            </span>
          </div>
        )}
      </div>

      {/* Main Waitroom Queue Canvas Box */}
      <div className="glass-card p-6 md:p-8 flex flex-col space-y-8 relative overflow-hidden border-primary/10 shadow-2xl">
        {/* Decorative Grid Mesh Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(170,240,209,0.06),transparent)] pointer-events-none"></div>

        {/* Dynamic Positional Status Display (Seu Lugar) */}
        <div className="bg-surface-container-low/60 rounded-xl p-6 border border-outline-variant/20 relative z-10 flex flex-col space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] text-primary-container font-montserrat font-bold tracking-widest uppercase flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-container pulse-glow-chip"></span>
                Seu Lugar na Fila
              </span>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-montserrat font-extrabold text-primary">
                  {queuePosition === 1 ? 'Sua Vez!' : `#${queuePosition}`}
                </span>
                <span className="text-xs text-on-surface-variant">
                  de {queueTotal} pessoas
                </span>
              </div>
            </div>

            <div className="space-y-1 text-left md:text-right">
              <span className="text-[10px] text-on-surface-variant font-inter tracking-widest uppercase block">
                Tempo Estimado
              </span>
              <span className="text-2xl font-montserrat font-extrabold text-secondary tracking-tight">
                {queuePosition === 1 ? 'Disponível' : `${waitTimeMin} min`}
              </span>
            </div>
          </div>

          {/* Progress Bar (Thin 4px with Mint Green gradient and a glow trailing the tip) */}
          <div className="w-full space-y-1.5">
            <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-primary-container/40 to-primary-container rounded-full transition-all duration-1000 relative shadow-mint-glow"
                style={{ width: `${progressPercent}%` }}
              >
                {/* Glowing tail dot */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary-container shadow-[0_0_10px_#aaf0d1]"></div>
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-on-surface-variant font-semibold">
              <span>Aguardando</span>
              <span>Pronto para Compra</span>
            </div>
          </div>
        </div>

        {/* Intelligent Avatar Flow Grid (The Animated Queue) — overflow-visible for balloons pop priority */}
        <div className="relative bg-surface-container-low/40 rounded-xl p-8 border border-outline-variant/10 min-h-[255px] flex items-center justify-center overflow-visible z-20">
          {/* Subtle connecting lines */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-outline-variant/20 to-transparent pointer-events-none"></div>
          
          <div className="grid grid-cols-3 gap-x-8 gap-y-8 relative z-10 w-full max-w-lg mx-auto">
            {avatars.map((av) => {
              const currentPlace = queuePosition + av.posOffset;
              const reaction = reactions[av.id];
              
              // Only render if place is greater than 0
              if (currentPlace <= 0) return <div key={av.id} className="w-16 h-16"></div>;

              return (
                <div
                  key={av.id}
                  onClick={() => handleAvatarClick(av.id)}
                  className="flex flex-col items-center group relative cursor-pointer select-none"
                >
                  {/* Floating Speech Bubble with absolute z-50 stack priority */}
                  {reaction?.phrase && (
                    <div className="absolute -top-16 z-50 bg-[#161917]/95 border border-primary-container/40 text-primary text-[9px] py-2 px-3 rounded-lg shadow-[0_6px_25px_rgba(0,0,0,0.7)] w-36 text-center font-inter animate-[fadeSlideIn_0.2s_ease-out_forwards] pointer-events-none leading-tight border-glow">
                      <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-[#161917] border-r border-b border-primary-container/40 rotate-45"></div>
                      {reaction.phrase}
                    </div>
                  )}

                  {/* Flying Emojis Emitter */}
                  {reaction?.emojis && (
                    <div className="absolute inset-0 pointer-events-none z-30 overflow-visible">
                      {reaction.emojis.map((emoji, index) => (
                        <span
                          key={index}
                          className="absolute text-base select-none animate-[emojiFly_1.6s_ease-out_forwards]"
                          style={{
                            left: '35%',
                            top: '-20%',
                            animationDelay: `${emoji.delay}ms`,
                            transformOrigin: 'bottom center',
                            ['--fly-angle' as any]: `${emoji.angle}px`,
                          }}
                        >
                          {emoji.char}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Floating tooltip on hover */}
                  {!reaction?.phrase && (
                    <div className="absolute -top-12 z-30 scale-0 group-hover:scale-100 bg-[#212423] border border-outline-variant/30 text-primary text-[10px] font-bold py-1.5 px-3 rounded shadow-xl transition-all duration-200 pointer-events-none w-24 text-center font-montserrat tracking-wide">
                      {av.isUser ? 'Você' : `Posição: #${currentPlace}`}
                    </div>
                  )}

                  {/* Render Avatar */}
                  {renderAvatarSVG(!!av.isUser, av.animClass, av.id)}

                  {/* User Label / Position chip */}
                  {av.isUser ? (
                    <span className="mt-2.5 bg-primary-container text-surface text-[9px] font-extrabold tracking-widest px-2.5 py-0.5 rounded uppercase font-montserrat pulse-glow-chip">
                      Você
                    </span>
                  ) : (
                    <span className="mt-2.5 text-on-surface-variant/70 text-[9px] font-bold font-inter tracking-wide transition-colors group-hover:text-primary">
                      #{currentPlace}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Waitroom CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2 relative z-10">
          <button
            onClick={leaveQueue}
            className="flex-1 py-3.5 border border-outline-variant/50 hover:bg-surface-container-high/60 text-on-surface font-montserrat font-bold text-xs uppercase tracking-widest rounded transition-all active:scale-95 text-center"
          >
            Desistir / Sair da Fila
          </button>
          
          <button
            onClick={proceedToCheckout}
            disabled={queuePosition > 1}
            className={`flex-1 py-3.5 rounded font-montserrat font-bold text-xs uppercase tracking-widest text-center transition-all duration-300 ${
              queuePosition <= 1
                ? 'bg-primary-container text-surface hover:scale-105 active:scale-95 shadow-mint-glow hover:shadow-[0_0_20px_rgba(170,240,209,0.4)]'
                : 'bg-surface-container-highest text-on-surface-variant/40 border border-outline-variant/10 cursor-not-allowed'
            }`}
          >
            Comprar Ingressos
          </button>
        </div>
      </div>

      {/* Show Details Summary card */}
      <div className="glass-card p-5 border-outline-variant/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <img
            className="w-12 h-12 object-cover rounded border border-outline-variant/30"
            alt={selectedShow.title}
            src={selectedShow.image}
          />
          <div className="text-left">
            <span className="text-[10px] text-secondary font-bold font-montserrat uppercase tracking-wider block">
              RESERVANDO INGRESSO PARA:
            </span>
            <h4 className="font-montserrat font-bold text-sm text-primary leading-tight">
              {selectedShow.title}
            </h4>
            <p className="text-[11px] font-inter text-on-surface-variant mt-0.5">
              {selectedShow.artist} • {selectedShow.location}
            </p>
          </div>
        </div>
        <div className="text-left md:text-right w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 md:pl-4 border-outline-variant/10 flex justify-between md:flex-col gap-1">
          <span className="text-[10px] uppercase font-bold tracking-widest">Preço Unidade:</span>
          <span className="text-primary font-montserrat font-extrabold text-sm">{selectedShow.price}</span>
        </div>
      </div>
    </div>
  );
};

export default QueueMonitor;
