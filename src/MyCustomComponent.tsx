// Importa o componente ShineWrapper da sua biblioteca local.
import { ShineWrapper } from "./components/ShineWrapper";

// Define um componente funcional que demonstra o uso do ShineWrapper.
const MyCustomComponent = () => {
  return (
    // Um contêiner simples para agrupar os exemplos.
    <div>
      {/* Primeiro exemplo: um brilho "invertido" e rápido.
        - angle={15}: Inclina o brilho para o lado oposto.
        - startX={-10} e endX={10}: O brilho começa na esquerda e se move para a direita, invertendo o padrão.
        - duration={0.5}: A animação é muito rápida, durando apenas 0.5 segundos.
        - shineColor="rgba(0, 0, 0, 0.5)": Define a cor do brilho como um amarelo semitransparente.
        - blur="10px": Aumenta o desfoque, tornando o brilho mais suave.
      */}
      <ShineWrapper
        angle={15}
        startX={-10}
        endX={10}
        duration={0.5}
        shineColor="rgba(0, 0, 0, 0.5)"
        blur="10px"
      >
        <button>Brilho Invertido</button>
      </ShineWrapper>
      
      {/* Segundo exemplo: um brilho sutil e reto.
        - angle={0}: Remove a inclinação, fazendo o brilho se mover verticalmente.
        - startX={15} e endX={-15}: O brilho começa na direita e se move para a esquerda.
        - duration={2}: A animação é lenta, durando 2 segundos.
        - shineColor="rgba(200, 200, 200, 0.1)": Define a cor do brilho como um cinza bem claro e quase transparente, tornando-o sutil.
      */}
      <ShineWrapper
        angle={0}
        startX={15}
        endX={-15}
        duration={2}
        shineColor="rgba(200, 200, 200, 0.1)"
      >
        <button>Brilho Reto</button>
      </ShineWrapper>
    </div>
  );
};

// Exporta o componente para ser usado em outras partes da aplicação.
export default MyCustomComponent;