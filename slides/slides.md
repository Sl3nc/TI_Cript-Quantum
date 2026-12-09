<!-- .slide: class="slide-cover" data-background-color="#0d1e33" -->

# Criptografia Pós-Quântica: Impactos no Uso Comum

PUC Minas · Instituto de Ciências Exatas e de Informática

Integrantes:

- Pedro Henrique Resende Menezes
- Thiago Caetano Dantas

Orientador:

- Sinaide Nunes Bezerra

---

<!-- .slide: class="slide-quote" -->

<!-- Contexto -->

<!-- Segundo Laure Locascio, diretora do Instituo Nacional de Padrões e Tecnologia dos Estados Unidos -->

## Introdução

“Especialistas preveem que **computadores quânticos** capazes de **quebrar as criptografias atuais** poderão surgir dentro de **uma década**, ameaçando a segurança e a privacidade de indivíduos, organizações e nações.”

> Laurie Locascio, diretora do NIST (tradução adaptada). [Fonte: _The Record_](https://therecord.media/nist-selects-first-group-of-quantum-resistant-encryption-tools) <citation src="1"></citation>

<!-- Isso significa que os dados de empresas, governos e seus próprios dados pessoais sofrem grande ameaça com o crescente desenvolvimento da computação quântica -->

---

<!-- .slide: class="slide-quote" -->

## Introdução

“**84% das organizações** acreditam que pelo menos parte de seus dados criptografados **já estão vulneráveis** a ataques de _Harvest now, decrypt later_”.

> Pesquisa com 1.001 decisores de TI e cibersegurança nos EUA, Reino Unido e Austrália (DigiCert/Propeller Insights, 2026). [Fonte](https://digicert.com/news/quantum-security-deployment-remains-stuck) <citation src="1"></citation>

<!-- Captura dados criptografados para decifra-los quando computadores quânticos estiverem acessíveis. -->

---

<!-- .slide: class="slide-pqc" -->

## Introdução

### Criptografia pós-quântica (PQC)

Nova geração de algoritmos criptográficos projetados para resistir a ataques de computadores quânticos.

Executada em computadores comuns.

---

<!-- .slide: class="slide-goals" -->

<!-- Como isso chega ao usuário - Problema - Justificativa -->

## Introdução

### Justificativa

Considerando essa iminente adoção da criptografia pós-quântica, **quais são os impactos dela no uso comum?**

Sem os dados, não saberemos!

<!-- Destacar a falta de dados para conhecer como sera esse impacto? -->

### Objetivos

1. Qual é o **custo computacional** dos esquemas pós-quânticos frente aos equivalentes clássicos **em hardware convencional**?
2. Os algoritmos pós-quânticos **são eficientes** o bastante para o uso cotidiano?

---

<!-- .slide: class="slide-nist" -->

## Fundamentação Teórica

### Papel do NIST

Estuda, desenvolve e padroniza a criptografia pós-quântica.

Categoriza em 5 níveis a proteção imposta pelos algoritmos:

| Nível de Segurança | Algoritmo de Referência |
| :----------------: | :---------------------: |
|      Nível 1       |         AES-128         |
|      Nível 2       |         SHA-256         |
|      Nível 3       |         AES-192         |
|      Nível 4       |         SHA-384         |
|      Nível 5       |         AES-256         |

---

<!-- .slide: class="slide-works" -->

## Trabalhos Relacionados

### Souvatzidaki et al., 2025

Investiga o comportamento dos esquemas pós-quânticos em **protocolos de transporte seguros**.

### HANNA et al., 2024

Avalia a viabilidade da criptografia pós-quântica em **dispositivos restritos**, como plataformas IoT.

<!-- Os trabalhos existentes se concentram na análise de contextos específicos. Diferentemente dessas abordagens, este estudo avança ao realizar uma avaliação do desempenho em uso comum -->

---

<!-- .slide: class="slide-bench" -->

## Metodologia

### Benchmark

<div class="cols cols-bench">
<div>
<img class="flow" src="assets/img/M(2).png" alt="Fluxograma da metodologia">
</div>
<div>
<ul>
<li>Escrito em C</li>
<li>Usa bibliotecas de referência
<ul>
<li>OpenSSL (Clássicos)</li>
<li>Liboqs (Pós-quânticos)</li>
</ul>
</li>
</ul>
</div>
</div>

---

<!-- .slide: class="slide-metrics" -->

## Metodologia

### 1) Planejar as Métricas

Representam os impactos e comportamentos dos algoritmos na máquina.

| Indicador                              | Unidade |
| -------------------------------------- | ------: |
| Tempo de execução                      |       s |
| Uso médio de CPU                       |       % |
| Uso médio de Memória RAM               |     MiB |
| Tempo por operação (etapas do desafio) | µs / op |

---

<!-- .slide: class="slide-challenges" -->

## Metodologia

### 2) Definir os Desafios

Amplamente utilizados em sistemas reais.

| Desafio        | Operações                                                |
| -------------- | -------------------------------------------------------- |
| Cifração       | keygen → encaps → kdf → encrypt → decaps → kdf → decrypt |
| Assinatura     | keygen → sign → verify                                   |
| Troca de chave | keygen → encaps → decaps                                 |

---

<!-- .slide: class="slide-pairs" -->

## Metodologia

### 3) Seleção dos pares de algoritmos

- Resolvem o mesmo desafio.
- Implementados nos níveis 1, 3 e 5 do NIST. <!-- .element: class="fragment" -->
- Submetidos a 250.000 repetições. <!-- .element: class="fragment" -->

| Desafio         | Clássico (OpenSSL) | Pós-quântico (liboqs) |
| --------------- | ------------------ | --------------------- |
| Assinatura      | ECDSA              | DSS                   |
| Troca de chaves | ECDH               | KEM                   |
| Cifração        | ECIES              | McEliece              |

---

<!-- .slide: class="slide-stack" -->

## Metodologia

### 4) Execução dos testes

Testes isolados e monitorados

Mesmos recursos por contêiner

| Ferramenta | Função                       |
| ---------- | ---------------------------- |
| Docker     | Ambiente isolado de execução |
| cAdvisor   | Coleta de uso de recursos    |
| Prometheus | Extração das métricas        |
| Grafana    | Dashboards e gráficos        |

---

<!-- .slide: class="slide-overview" -->

## Resultados

### Visão Geral

Nos três desafios e nos três níveis, o pós-quântico:

<ul>
<li class="fragment" data-fragment-index="1">Possui menor tempo de execução.</li>
<li class="fragment" data-fragment-index="2">Variou mais o consumo de memória RAM.</li>
</ul>

**Execução dos Algoritmos no Nível 5.**

<table>
  <thead>
    <tr>
      <th rowspan="2">Métrica</th>
      <th colspan="3">Clássico</th>
      <th colspan="3">Pós-quântico</th>
    </tr>
    <tr>
      <th>ECDSA</th>
      <th>ECIES</th>
      <th>ECDH</th>
      <th>DSS</th>
      <th>McEliece</th>
      <th>KEM</th>
    </tr>
  </thead>
  <tbody>
    <tr class="fragment" data-fragment-index="1">
      <td>Tempo de Execução</td>
      <td>05 min : 54 seg</td>
      <td>09 min : 09 seg</td>
      <td>09 min : 51 seg</td>
      <td>01 min : 33 seg</td>
      <td>00 min : 58 seg</td>
      <td>00 min : 18 seg</td>
    </tr>
    <tr class="fragment" data-fragment-index="2">
      <td>Consumo Médio da Memória</td>
      <td>1,34 MiB</td>
      <td>1,38 MiB</td>
      <td>1,35 MiB</td>
      <td>1,39 MiB</td>
      <td class="outlier">3,15 MiB</td>
      <td>1,19 MiB</td>
    </tr>
    <tr>
      <td>Consumo Médio da CPU</td>
      <td>86,7%</td>
      <td>91,6%</td>
      <td>90,5%</td>
      <td>68,1%</td>
      <td>54,1%</td>
      <td>30,9%</td>
    </tr>
  </tbody>
</table>

---

<!-- .slide: class="slide-result" -->

## Resultados

### **ECIES** (_Clássico_) vs **McEliece** (_Pós-Quântico_)

<ul class="claims-wide-list">
<li>No nível 5, McEliece é ~9,5× mais rápido.</li>
<li class="fragment" data-fragment-index="1">A geração de chaves do McEliece é, em média, ~777× mais lenta e ~2,2× maior.</li>
<li class="fragment" data-fragment-index="2">Chave gerada uma vez é o mais próximo do uso real.</li>
</ul>

<div class="claims-stage claims-stage-wide">
<div class="stage-base">
<p class="col-label">Tempo total · nível 5 · 250 mil ciclos</p>
<div class="chart">
<div class="bars">
<div class="bar-line"><span class="bar-algo classic">ECIES</span><span class="bar-track"><span class="bar-fill classic" style="width:100%"></span></span><span class="bar-value">9 min 09 s</span></div>
<div class="bar-line"><span class="bar-algo pq">McEliece</span><span class="bar-track"><span class="bar-fill pq" style="width:10.6%"></span></span><span class="bar-value">58 s</span></div>
</div>
</div>
</div>
<div class="fragment" data-fragment-index="1">
<div class="panel-split">
<div>
<p class="col-label">Geração de chave · nível 5</p>
<table>
<thead>
<tr><th>Algoritmo</th><th>Tempo</th></tr>
</thead>
<tbody>
<tr><td>ECIES</td><td>0,26 ms</td></tr>
<tr><td>McEliece</td><td>204,37 ms</td></tr>
</tbody>
</table>
<p class="claims-note">Única etapa em que o McEliece perde para o ECIES.</p>
</div>
<div class="crop crop-right">
<img src="assets/img/ecies-mcelice.png" alt="Consumo de memória dos algoritmos ECIES e McEliece no nível 5">
</div>
</div>
</div>
<div class="fragment" data-fragment-index="2">
<p class="col-label">Fração do ciclo gasta em geração de chave · McEliece</p>
<div class="share-row">
<span class="share-name">Chave uma vez</span>
<div class="share"><span class="share-key" style="width:0.35%"></span><span class="share-ops"></span></div>
<span class="share-val">0,35%</span>
</div>
<div class="share-row">
<span class="share-name">Chave por mensagem</span>
<div class="share"><span class="share-key" style="width:99.9%"></span><span class="share-ops"></span></div>
<span class="share-val">99,9%</span>
</div>
<div class="share-legend">
<span><i class="pq"></i>Geração de chave</span>
<span><i class="soft"></i>Operações por mensagem</span>
</div>
</div>
</div>

<!-- | Métrica (nível 5)     |          ECIES |       McEliece |
| --------------------- | -------------: | -------------: |
| Tempo total           |     9 min 09 s |           58 s |
| Consumo médio de CPU  |          91.6% |          54.1% |
| Consumo médio de RAM  |       1.38 MiB |       3.15 MiB |
| Geração de chave      |      263.08 µs |      204.37 ms |
| Encapsulamento        |      475.96 µs |       78.14 µs |
| Desencapsulamento     |      475.59 µs |      148.59 µs |
| Cifragem / decifragem | 2.50 / 2.08 µs | 1.45 / 1.50 µs | -->

---

<!-- .slide: class="slide-result" -->

## Resultados

### **ECDSA** (_Clássico_) vs **DSS** (_Pós-Quântico_)

<ul class="claims-wide-list">
<li>DSS mais rápido em 8 das 9 operações, nos três níveis.</li>
<li class="fragment" data-fragment-index="1">O nível 3 do ECDSA é 2× mais lento que seu nível 5.</li>
<li class="fragment" data-fragment-index="2">O preço: a chave pública do DSS é 19,5× maior que a do ECDSA.</li>
</ul>

<div class="claims-stage claims-stage-wide">
<div class="stage-base">
<p class="col-label">Vantagem do DSS por operação · 250 mil ciclos</p>
<table>
<thead>
<tr><th>Operação</th><th>Nível 1</th><th>Nível 3</th><th>Nível 5</th></tr>
</thead>
<tbody>
<tr><td>Geração de chave</td><td>1,3×</td><td>18,7×</td><td>2,9×</td></tr>
<tr><td>Assinatura</td><td class="loss">ECDSA 2,7×</td><td>7,0×</td><td>2,1×</td></tr>
<tr><td>Verificação</td><td>3,0×</td><td>16,8×</td><td>8,8×</td></tr>
</tbody>
</table>
<p class="claims-note">A única derrota do DSS é a assinatura no nível 1.</p>
</div>
<div class="fragment" data-fragment-index="1">
<p class="col-label">Tempo total por nível</p>
<div class="chart">
<div class="chart-row">
<div class="chart-label"><strong>Nível 1</strong></div>
<div class="bars">
<div class="bar-line"><span class="bar-algo classic">ECDSA</span><span class="bar-track"><span class="bar-fill classic" style="width:6%"></span></span><span class="bar-value">48 s</span></div>
<div class="bar-line"><span class="bar-algo pq">DSS</span><span class="bar-track"><span class="bar-fill pq" style="width:5%"></span></span><span class="bar-value">41 s</span></div>
</div>
</div>
<div class="chart-row">
<div class="chart-label"><strong>Nível 3</strong></div>
<div class="bars">
<div class="bar-line"><span class="bar-algo classic">ECDSA</span><span class="bar-track"><span class="bar-fill classic" style="width:100%"></span></span><span class="bar-value">760 s</span></div>
<div class="bar-line"><span class="bar-algo pq">DSS</span><span class="bar-track"><span class="bar-fill pq" style="width:9%"></span></span><span class="bar-value">65 s</span></div>
</div>
</div>
<div class="chart-row">
<div class="chart-label"><strong>Nível 5</strong></div>
<div class="bars">
<div class="bar-line"><span class="bar-algo classic">ECDSA</span><span class="bar-track"><span class="bar-fill classic" style="width:47%"></span></span><span class="bar-value">354 s</span></div>
<div class="bar-line"><span class="bar-algo pq">DSS</span><span class="bar-track"><span class="bar-fill pq" style="width:12%"></span></span><span class="bar-value">93 s</span></div>
</div>
</div>
</div>
</div>
<div class="fragment" data-fragment-index="2">
<p class="col-label">Chave pública · nível 5</p>
<div class="chart">
<div class="bars">
<div class="bar-line"><span class="bar-algo classic">ECDSA</span><span class="bar-track"><span class="bar-fill classic" style="width:5%"></span></span><span class="bar-value">133 B</span></div>
<div class="bar-line"><span class="bar-algo pq">DSS</span><span class="bar-track"><span class="bar-fill pq" style="width:100%"></span></span><span class="bar-value">2.592 B</span></div>
</div>
</div>
<p class="claims-note">Único ponto em que o DSS perde para o ECDSA.</p>
</div>
</div>

<!-- | Métrica (nível 5)    |      ECDSA |        DSS |
| -------------------- | ---------: | ---------: |
| Tempo total          | 5 min 54 s | 1 min 33 s |
| Consumo médio de CPU |      86.7% |      68.1% |
| Consumo médio de RAM |   1.34 MiB |   1.39 MiB |
| Geração de chave     |  254.67 µs |   88.48 µs |
| Assinatura           |  391.24 µs |  189.50 µs |
| Verificação          |  753.88 µs |   85.61 µs | -->

---

<!-- .slide: class="slide-result" -->

## Resultados

### **ECDH** (_Clássico_) vs **KEM** (_Pós-Quântico_)

<ul class="claims-wide-list">
<li>As três operações do KEM têm custo aproximado.</li>
<li class="fragment" data-fragment-index="1">O KEM cresce linearmente com a chave.</li>
<li class="fragment" data-fragment-index="2">Pequeno tempo de execução do KEM dificulta a medição.</li>
</ul>

<div class="claims-stage claims-stage-wide">
<div class="stage-base">
<p class="col-label">Tempo por operação · nível 5 · 250 mil ciclos</p>
<table class="table-narrow">
<thead>
<tr><th>Operação</th><th>ECDH</th><th>KEM</th></tr>
</thead>
<tbody>
<tr><td>Geração de chave</td><td>251,21 µs</td><td>22,68 µs</td></tr>
<tr><td>Encapsulamento</td><td>460,53 µs</td><td>24,20 µs</td></tr>
<tr><td>Desencapsulamento</td><td>459,77 µs</td><td>27,57 µs</td></tr>
</tbody>
</table>
<p class="claims-note">No ECDH, encapsular e desencapsular custam 1,8× a geração de chave; no KEM, as três custam o mesmo.</p>
</div>
<div class="fragment" data-fragment-index="1">
<p class="col-label">Crescimento do nível 1 ao nível 5</p>
<div class="chart chart-single">
<div class="chart-row">
<div class="chart-label"><strong>KEM · chave</strong><span>800 → 1.568 B</span></div>
<div class="bars"><div class="bar-line"><span class="bar-track"><span class="bar-fill pq" style="width:32%"></span></span><span class="bar-value">2,0×</span></div></div>
</div>
<div class="chart-row">
<div class="chart-label"><strong>KEM · operação</strong><span>10,80 → 22,68 µs</span></div>
<div class="bars"><div class="bar-line"><span class="bar-track"><span class="bar-fill pq" style="width:34%"></span></span><span class="bar-value">2,1×</span></div></div>
</div>
<div class="chart-row">
<div class="chart-label"><strong>ECDH · chave</strong><span>65 → 133 B</span></div>
<div class="bars"><div class="bar-line"><span class="bar-track"><span class="bar-fill classic" style="width:34%"></span></span><span class="bar-value">2,0×</span></div></div>
</div>
<div class="chart-row">
<div class="chart-label"><strong>ECDH · operação</strong><span>40,91 → 251,21 µs</span></div>
<div class="bars"><div class="bar-line"><span class="bar-track"><span class="bar-fill classic" style="width:100%"></span></span><span class="bar-value">6,1×</span></div></div>
</div>
</div>
</div>
<div class="fragment" data-fragment-index="2">
<div class="crop crop-left crop-ecdh">
<img src="assets/img/ecdh-kem.png" alt="Ocupação de CPU dos algoritmos ECDH e KEM no nível 5">
</div>
<p class="claims-note note-under">O KEM executa em 18 s, com 30,9% de CPU média; o ECDH, em 9 min 51 s.</p>
</div>
</div>

<!-- | Métrica (nível 5)    |       ECDH |      KEM |
| -------------------- | ---------: | -------: |
| Tempo total          | 9 min 51 s |     18 s |
| Consumo médio de CPU |      90.5% |    30.9% |
| Consumo médio de RAM |   1.35 MiB | 1.19 MiB |
| Geração de chave     |  251.21 µs | 22.68 µs |
| Encapsulamento       |  460.53 µs | 24.20 µs |
| Desencapsulamento    |  459.77 µs | 27.57 µs | -->

---

<!-- .slide: class="slide-result" -->

## Resultados

### Principais Resultados

<div class="claims">
<ul>
<li><strong>A principal desvantagem dos pós-quânticos está no tamanho da chave:</strong> <em>19,5× / 11,8× / 10.209×</em></li>
<li class="fragment" data-fragment-index="1"><strong>Diferentes escalonamentos:</strong> <em>tempo de execução dos pós-quânticos cresce ~2× do nível 1 ao 5, clássicos ~6×.</em></li>
<li class="fragment" data-fragment-index="2"><strong>O consumo médio de CPU, isoladamente, é uma métrica enganosa para execuções curtas:</strong> <em>a média varia com a duração da carga.</em></li>
<li class="fragment" data-fragment-index="3"><strong>Impactos da implementação:</strong> <em>os três clássicos foram mais lentos no nível 3 que no 5 (curva P-384 sem otimização no OpenSSL).</em></li> 
</ul>

<div class="claims-stage">
<div class="stage-base">
<p class="col-label">Chave pública · nível 5</p>
<table>
<thead>
<tr><th>Desafio</th><th>Clássico</th><th>Pós-quântico</th></tr>
</thead>
<tbody>
<tr><td>Assinatura</td><td>ECDSA · 133 B</td><td>DSS · 2.592 B <span class="ratio">19,5×</span></td></tr>
<tr><td>Troca de chaves</td><td>ECDH · 133 B</td><td>KEM · 1.568 B <span class="ratio">11,8×</span></td></tr>
<tr><td>Cifração</td><td>ECIES · 133 B</td><td>McEliece · 1.357.824 B <span class="ratio">10.209×</span></td></tr>
</tbody>
</table>
</div>
<div class="fragment" data-fragment-index="1">
<p class="col-label">Crescimento do tempo total · nível 1 → nível 5</p>
<div class="chart chart-single">
<div class="chart-row">
<div class="chart-label"><strong>McEliece</strong><span>30 s → 58 s</span></div>
<div class="bars"><div class="bar-line"><span class="bar-track"><span class="bar-fill pq" style="width:26%"></span></span><span class="bar-value">1,9×</span></div></div>
</div>
<div class="chart-row">
<div class="chart-label"><strong>KEM</strong><span>8 s → 18 s</span></div>
<div class="bars"><div class="bar-line"><span class="bar-track"><span class="bar-fill pq" style="width:31%"></span></span><span class="bar-value">2,3×</span></div></div>
</div>
<div class="chart-row">
<div class="chart-label"><strong>DSS</strong><span>41 s → 93 s</span></div>
<div class="bars"><div class="bar-line"><span class="bar-track"><span class="bar-fill pq" style="width:31%"></span></span><span class="bar-value">2,3×</span></div></div>
</div>
<div class="chart-row">
<div class="chart-label"><strong>ECDSA</strong><span>48 s → 5 min 54 s</span></div>
<div class="bars"><div class="bar-line"><span class="bar-track"><span class="bar-fill classic" style="width:100%"></span></span><span class="bar-value">7,4×</span></div></div>
</div>
<div class="chart-row">
<div class="chart-label"><strong>ECIES</strong><span>1 min 34 s → 9 min 09 s</span></div>
<div class="bars"><div class="bar-line"><span class="bar-track"><span class="bar-fill classic" style="width:79%"></span></span><span class="bar-value">5,8×</span></div></div>
</div>
<div class="chart-row">
<div class="chart-label"><strong>ECDH</strong><span>1 min 39 s → 9 min 51 s</span></div>
<div class="bars"><div class="bar-line"><span class="bar-track"><span class="bar-fill classic" style="width:81%"></span></span><span class="bar-value">6,0×</span></div></div>
</div>
</div>
</div>
<div class="fragment" data-fragment-index="2">
<p class="col-label">18 execuções · duração × CPU média</p>
<div class="scatter">
<svg viewBox="0 0 1000 470" role="img" aria-label="Duração da execução contra ocupação média de CPU, nas 18 execuções">
<g font-size="26" fill="#46536a">
<line x1="80" y1="360.0" x2="950" y2="360.0" stroke="#d9d5cd" stroke-width="1"/>
<text x="64" y="369.0" text-anchor="end">0%</text>
<line x1="80" y1="281.0" x2="950" y2="281.0" stroke="#d9d5cd" stroke-width="1"/>
<text x="64" y="290.0" text-anchor="end">25%</text>
<line x1="80" y1="202.0" x2="950" y2="202.0" stroke="#d9d5cd" stroke-width="1"/>
<text x="64" y="211.0" text-anchor="end">50%</text>
<line x1="80" y1="123.0" x2="950" y2="123.0" stroke="#d9d5cd" stroke-width="1"/>
<text x="64" y="132.0" text-anchor="end">75%</text>
<line x1="80" y1="44.0" x2="950" y2="44.0" stroke="#d9d5cd" stroke-width="1"/>
<text x="64" y="53.0" text-anchor="end">100%</text>
<line x1="117.8" y1="44" x2="117.8" y2="360" stroke="#e3ddd2" stroke-width="1" stroke-dasharray="5 7"/>
<text x="117.8" y="396" text-anchor="middle">10 s</text>
<line x1="421.2" y1="44" x2="421.2" y2="360" stroke="#e3ddd2" stroke-width="1" stroke-dasharray="5 7"/>
<text x="421.2" y="396" text-anchor="middle">1 min</text>
<line x1="811.1" y1="44" x2="811.1" y2="360" stroke="#e3ddd2" stroke-width="1" stroke-dasharray="5 7"/>
<text x="811.1" y="396" text-anchor="middle">10 min</text>
</g>
<circle cx="383.4" cy="186.2" r="9" fill="#1f5f8b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="851.1" cy="71.8" r="9" fill="#1f5f8b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="721.7" cy="86.0" r="9" fill="#1f5f8b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="497.2" cy="154.0" r="9" fill="#1f5f8b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="919.0" cy="59.8" r="9" fill="#1f5f8b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="796.0" cy="70.5" r="9" fill="#1f5f8b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="506.0" cy="169.1" r="9" fill="#1f5f8b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="950.0" cy="60.4" r="9" fill="#1f5f8b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="808.5" cy="74.0" r="9" fill="#1f5f8b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="356.7" cy="210.8" r="9" fill="#b4651b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="434.7" cy="185.9" r="9" fill="#b4651b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="495.4" cy="144.8" r="9" fill="#b4651b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="303.8" cy="237.1" r="9" fill="#b4651b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="372.5" cy="208.6" r="9" fill="#b4651b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="415.4" cy="189.0" r="9" fill="#b4651b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="80.0" cy="308.5" r="9" fill="#b4651b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="162.2" cy="308.2" r="9" fill="#b4651b" stroke="#fbf7f0" stroke-width="2"/>
<circle cx="217.3" cy="262.4" r="9" fill="#b4651b" stroke="#fbf7f0" stroke-width="2"/>
<g font-size="26" fill="#12263f">
</g>
<g font-size="25" fill="#46536a">
<circle cx="89" cy="20" r="9" fill="#1f5f8b"/>
<text x="106" y="29">clássico</text>
<circle cx="270" cy="20" r="9" fill="#b4651b"/>
<text x="287" y="29">pós-quântico</text>
<text x="515.0" y="440" text-anchor="middle">duração da execução (escala log)</text>
</g></svg>
</div>
</div>
<div class="fragment" data-fragment-index="3">
<p class="col-label">Geração de chave · operação de curva</p>
<div class="chart">
<div class="chart-row">
<div class="chart-label"><strong>ECDSA</strong><span>P-384 → P-521</span></div>
<div class="bars">
<div class="bar-line"><span class="bar-algo classic">N3</span><span class="bar-track"><span class="bar-fill classic" style="width:97%"></span></span><span class="bar-value">1,05 ms</span></div>
<div class="bar-line"><span class="bar-algo classic">N5</span><span class="bar-track"><span class="bar-fill soft" style="width:24%"></span></span><span class="bar-value">255 µs</span></div>
</div>
</div>
<div class="chart-row">
<div class="chart-label"><strong>ECIES</strong><span>P-384 → P-521</span></div>
<div class="bars">
<div class="bar-line"><span class="bar-algo classic">N3</span><span class="bar-track"><span class="bar-fill classic" style="width:100%"></span></span><span class="bar-value">1,08 ms</span></div>
<div class="bar-line"><span class="bar-algo classic">N5</span><span class="bar-track"><span class="bar-fill soft" style="width:24%"></span></span><span class="bar-value">263 µs</span></div>
</div>
</div>
<div class="chart-row">
<div class="chart-label"><strong>ECDH</strong><span>P-384 → P-521</span></div>
<div class="bars">
<div class="bar-line"><span class="bar-algo classic">N3</span><span class="bar-track"><span class="bar-fill classic" style="width:97%"></span></span><span class="bar-value">1,05 ms</span></div>
<div class="bar-line"><span class="bar-algo classic">N5</span><span class="bar-track"><span class="bar-fill soft" style="width:23%"></span></span><span class="bar-value">251 µs</span></div>
</div>
</div>
</div>
</div>
</div>

</div>

---

<!-- .slide: class="slide-qa" -->

## Conclusão

### Respostas às Questões

#### Qual é o custo computacional dos esquemas pós-quânticos frente aos equivalentes clássicos em hardware convencional?

Menor em processamento, maior em armazenamento.

#### Os algoritmos pós-quânticos são eficientes o bastante para o uso cotidiano?

Sim, com ressalvas que dependem do desafio e do parâmetro.

---

<!-- .slide: class="slide-findings" -->

## Conclusão

### Considerações Finais

Migração viável, mas como projeto de engenharia.

- **Não é apenas uma troca de biblioteca**: exige planejamento, medição e validação.
- **Dimensionar o armazenamento** para chaves maiores.

### Ressalva

- Ataques físicos, de canal lateral e de injeção de falhas **continuam viáveis**.

---

<!-- .slide: class="slide-future" -->

## Conclusão

### Trabalhos Futuros

| Frente         | Próximos passos                                 |
| -------------- | ----------------------------------------------- |
| Algoritmos     | HQC, SLH-DSA e Falcon                           |
| Plataformas    | ARM e IoT de baixo consumo                      |
| Métricas       | Energia, tráfego e latência de handshake em TLS |
| Implementações | Comparar com outras bibliotecas e arquiteturas  |

---

<!-- .slide: class="slide-refs" -->

## Principais Referências

<div class="references">

<p class="col-label">Ameaça e padronização</p>

<ul>
  <li>DAM, D.-T. et al. A survey of post-quantum cryptography: start of a new race. <em>Cryptography</em>, v. 7, n. 3, 2023.</li>
  <li>BAVDEKAR, R. et al. Post quantum cryptography: techniques, challenges, standardization, and directions for future research. arXiv:2202.02826, 2022.</li>
  <li>NATIONAL INSTITUTE OF STANDARDS AND TECHNOLOGY (NIST). <em>NIST releases first 3 finalized post-quantum encryption standards</em>. 2024.</li>
</ul>

<p class="col-label">Desempenho e migração</p>

<ul>
  <li>SOSNOWSKI, M. et al. The performance of post-quantum TLS 1.3. In: <em>Companion of the 19th International Conference on Emerging Networking Experiments and Technologies</em>. ACM, 2023. p. 1–9.</li>
  <li>ABBASI, M. et al. A practical performance benchmark of post-quantum algorithms. <em>Cryptography</em>, v. 9, n. 2, p. 32, 2025.</li>
  <li>SOUVATZIDAKI, K. et al. Post-quantum key exchange in TLS 1.3: further analysis and benchmarks. <em>Cryptography</em>, v. 9, n. 4, p. 73, 2025.</li>
  <li>HANNA, Y. et al. Post-quantum cryptography for internet of things: a survey and performance analysis. arXiv, 2024.</li>
</ul>

<p class="col-label">Segurança de implementação</p>

<ul>
  <li>CANTO, A. C. et al. Algorithmic security is insufficient: a comprehensive survey on implementation attacks haunting post-quantum security. <em>Cryptography</em>, 2023.</li>
  <li>WANG, R.; BRISFORS, M.; DUBROVA, E. A side-channel attack on a higher-order masked Crystals-Kyber implementation. In: <em>Applied Cryptography and Network Security (ACNS)</em>. Springer, 2024. p. 301–324.</li>
</ul>

</div>
