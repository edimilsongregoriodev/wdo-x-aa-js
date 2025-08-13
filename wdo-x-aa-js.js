<script>
  // Letras dos meses
  const letras = ['G','H','J','K','M','N','Q','U','V','X','Z','F'];

  // Data atual
  const hoje = new Date();
  const mes = hoje.getMonth(); // 0 a 11
  const ano = hoje.getFullYear().toString().slice(-2); // últimos 2 dígitos

  // Gera o código
  const codigo = 'WDO' + letras[mes] + ano;

  // Exibe
  document.getElementById('codigo-mini-dolar').innerHTML = 
    `<strong>Código do Mini Dólar Futuro De Operação Atual, com vencimento no primeiro dia do próximo mês, é:</strong> ${codigo}`;
</script>
