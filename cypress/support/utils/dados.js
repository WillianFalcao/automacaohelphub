// Geração de massa de dados para os testes

export function gerarCpfValido() {
  const n = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10));
  if (n.every((d) => d === n[0])) n[8] = (n[8] + 1) % 10;
  const dv = (base) => {
    const soma = base.reduce((acc, d, i) => acc + d * (base.length + 1 - i), 0);
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };
  const d1 = dv(n);
  const d2 = dv([...n, d1]);
  return [...n, d1, d2].join("");
}

function dataISO(data) {
  return data.toISOString().slice(0, 10);
}

// Converte uma descrição legível (usada nas features) em uma data AAAA-MM-DD
export function dataNascimento(descricao) {
  const hoje = new Date();
  switch (descricao) {
    case "maior de idade":
      return dataISO(new Date(Date.UTC(hoje.getFullYear() - 30, 0, 15)));
    case "menor de idade":
      return dataISO(new Date(Date.UTC(hoje.getFullYear() - 17, hoje.getMonth(), hoje.getDate())));
    case "no futuro":
      return dataISO(new Date(Date.UTC(hoje.getFullYear() + 1, hoje.getMonth(), hoje.getDate())));
    case "vazia":
    case "":
      return "";
    default:
      return descricao;
  }
}

export function resolverCpf(descricao) {
  if (descricao === "válido") return gerarCpfValido();
  if (descricao === "vazio") return "";
  return descricao;
}
