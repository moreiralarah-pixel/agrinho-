document.getElementsByTagName("h1")[0].style.fontSize = "6vw";document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  const insightDisplay = document.getElementById("insight-display");

  // Dicionário de fatos sustentáveis para gerar os insights dinâmicos
  const insights = {
    irrigacao: "💧 Otimização Concluída: Sensores de umidade no solo reduziram o desperdício de água em 40% nas plantações hoje.",
    carbono: "🌱 Absorção Calculada: O plantio direto e a integração lavoura-pecuária-floresta (ILPF) retiveram mais CO₂ nas raízes.",
    drones: "🛸 Varredura Finalizada: Algoritmos de IA detectaram focos iniciais de pragas, evitando o uso desnecessário de defensivos em larga escala."
  };

  // Função para criar o efeito de numeração subindo (Count Up)
  const runCounter = (element) => {
    const target = +element.getAttribute("data-target");
    let count = 0;
    // Define a velocidade baseada no tamanho do número para terminarem juntos
    const speed = target / 50; 

    const updateCount = () => {
      count += speed;
      if (count < target) {
        element.innerText = Math.floor(count).toLocaleString('pt-BR');
        setTimeout(updateCount, 20);
      } else {
        element.innerText = target.toLocaleString('pt-BR');
      }
    };

    updateCount();
  };

  // Adiciona os eventos de clique nos botões dos cards
  cards.forEach(card => {
    const button = card.querySelector(".btn-action");
    const counter = card.querySelector(".counter");
    const techType = card.getAttribute("data-tech");

    button.addEventListener("click", () => {
      // 1. Roda a animação dos números
      counter.innerText = "0";
      runCounter(counter);

      // 2. Altera o texto de insight com efeito visual
      insightDisplay.style.animation = 'none';
      // Trigger de reflow para resetar a animação do CSS
      insightDisplay.offsetHeight; 
      
      insightDisplay.style.animation = 'fadeIn 0.5s ease-in-out';
      insightDisplay.innerHTML = `<p>${insights[techType]}</p>`;
      
      // 3. Efeito temporário no botão para feedback visual de sucesso
      const originalText = button.innerText;
      button.innerText = "Processado! ✓";
      button.style.background = "#2e7d32";
      
      setTimeout(() => {
        button.innerText = originalText;
        button.style.background = "";
      }, 2000);
    });
  });
});