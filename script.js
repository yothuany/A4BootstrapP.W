document.getElementById("formAluno").addEventListener("submit", function(e) {
      e.preventDefault();

      const nome = document.getElementById("nome").value;
      const email = document.getElementById("email").value;
      const curso = document.getElementById("curso").value;
      const status = document.getElementById("status").value;

      let badgeClass = "bg-secondary";
      if (status === "Ativo") badgeClass = "bg-success";
      if (status === "Pendente") badgeClass = "bg-warning text-dark";
      if (status === "Inativo") badgeClass = "bg-danger";

      const tabela = document.getElementById("tabelaAlunos").querySelector("tbody");
      const novaLinha = document.createElement("tr");

      novaLinha.innerHTML = `
        <td><a href="#" class="text-decoration-none">${nome}</a></td>
        <td>${email}</td>
        <td><span class="badge bg-secondary">${curso}</span></td>
        <td><span class="badge ${badgeClass}">${status}</span></td>
      `;

      tabela.appendChild(novaLinha);
      this.reset();
});