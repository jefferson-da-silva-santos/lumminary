# 🌟 Luminary

**Luminary** é a biblioteca React que adiciona efeitos de brilho incríveis aos seus elementos! ✨
Transforme qualquer botão, card ou imagem em algo que chama atenção com estilo minimalista e totalmente customizável.

---

## 💡 Como Funciona

O segredo está no componente **`ShineWrapper`**. Ele atua como um **invólucro mágico** que envolve seu componente e adiciona uma camada de brilho animada quando o usuário passa o mouse.

Principais recursos:

* **Hover automático:** Não precisa se preocupar com `useState` ou eventos de mouse.
* **Customização total:** Cor, ângulo, duração, desfoque e largura do brilho controlados via props.
* **CSS moderno:** Animações suaves utilizando variáveis CSS.

---

## 🚀 Instalação

Instale a biblioteca no seu projeto React:

```bash
npm install luminary
# ou
yarn add luminary
```

Importe o CSS no seu projeto para ativar os estilos do brilho:

```tsx
// main.tsx ou App.tsx
import 'luminary/dist/style.css';
```

---

## ✨ Uso Básico

Envolva qualquer elemento com o `ShineWrapper` e pronto!

```tsx
import { ShineWrapper } from 'luminary';

const MeuComponente = () => (
  <ShineWrapper>
    <button>Passe o mouse aqui!</button>
  </ShineWrapper>
);
```

---

## 🎨 Props Personalizáveis

| Propriedade  | Tipo     | Padrão                       | Descrição                            |
| ------------ | -------- | ---------------------------- | ------------------------------------ |
| `duration`   | `number` | `1.3`                        | Duração da animação em segundos      |
| `angle`      | `number` | `-6`                         | Ângulo do brilho em graus            |
| `startX`     | `number` | `26`                         | Posição inicial do brilho (rem)      |
| `endX`       | `number` | `-26`                        | Posição final do brilho (rem)        |
| `shineColor` | `string` | `'rgba(255, 255, 255, 0.2)'` | Cor do brilho                        |
| `shineWidth` | `string` | `'100%'`                     | Largura do brilho (`rem`, `px`, `%`) |
| `blur`       | `string` | `'7px'`                      | Desfoque da camada de brilho         |

---

## 👴 Exemplos Avançados

```tsx
import { ShineWrapper } from 'luminary';

const Showcase = () => (
  <div style={{ display: 'flex', gap: '20px' }}>
    {/* Brilho padrão */}
    <ShineWrapper>
      <button>Brilho Padrão</button>
    </ShineWrapper>

    {/* Brilho rápido e dourado */}
    <ShineWrapper duration={0.8} shineColor="rgba(255, 215, 0, 0.4)" blur="5px">
      <button>Brilho Dourado</button>
    </ShineWrapper>

    {/* Brilho lento, azul e inclinado */}
    <ShineWrapper
      duration={2.5}
      angle={15}
      shineColor="rgba(0, 191, 255, 0.3)"
      shineWidth="150%"
    >
      <button>Brilho Azul</button>
    </ShineWrapper>
  </div>
);
```

---

## 🎉 Porque você vai amar

* Minimalista e moderno 😎
* Sem dependências externas pesadas 💨
* Fácil de usar e integrar 💻
* Brilho suave, elegante e totalmente customizável ✨

---

## 🛠️ Contribuindo

Quer adicionar novos efeitos ou melhorar a biblioteca? Sinta-se à vontade!
Basta abrir um PR e brilhar com a gente 🌟

---

## 📜 Licença

MIT © 2025 Luminary

---

Se você quiser, posso criar **uma versão ainda mais divertida e visual do README**, usando emojis, badges, GIFs e seções “brincalhonas” para deixar a biblioteca com uma cara mais viva e chamativa, tipo as libs modernas do npm.

Quer que eu faça essa versão também?
# lumminary
