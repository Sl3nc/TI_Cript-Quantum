# Criptografia Pós-Quântica: Impactos No Uso Comum

PUC Minas - Instituto de Ciências Exatas e Informática

Integrantes:

- Pedro Henrique Resende Menezes
- Thiago Caetano Dantas

Orientador:

- Sinaide Bezerra Nunes

---

<!-- Contexto -->

<!-- Segundo Laure Locascio, diretora do Instituo Nacional de Padrões e Tecnologia dos Estados Unidos -->

## Introdução

"Especialistas preveem que **computadores quânticos** capazes de **quebrar as criptografia atuais** poderão surgir dentro de **uma década**, ameaçando a segurança e a privacidade de indivíduos, organizações e nações."

> Laurie Locascio, diretora do NIST (tradução adaptada). [Fonte: _The Record_](https://therecord.media/nist-selects-first-group-of-quantum-resistant-encryption-tools) <citation src="1"></citation>

<!-- Isso significa que os dados de empresas, governos e seus próprios dados pessoais sofrem grande ameaça com o crescente desenvolvimento da computação quântica -->

---

## Introdução

"**84% das organizações** acreditam que pelo menos parte de seus dados criptografados **já estão vulneráveis** a ataques de _Harvest now, decrypt later_".

> Pesquisa com 1.001 decisores de TI e cibersegurança nos EUA, Reino Unido e Austrália (DigiCert/Propeller Insights, 2026). [Fonte](https://digicert.com/news/quantum-security-deployment-remains-stuck) <citation src="1"></citation>

<!-- Captura dados criptografados para decifra-los quando computadores quânticos estiverem acessíveis. -->

---

## Introdução

### Criptografia pós-quântica (PQC)

Nova geração de algoritmos criptográficos projetados para resistir a ataques de computadores quânticos.

Executada em computadores comuns.

---

<!-- Como isso chega ao usuário - Problema - Justificativa -->

## Introdução

### Problema

Considerando essa eminente migração, quais são os impactos dela no uso comum?

Sem os dados, não saberemos!

- Seu computador pessoal ficará mais lento?

- Precisará investir em mais armazenamento?

- Enviar e-mails e mensagens irá demorar mais?

<!-- Destacar a falta de dados para conhecer como sera esse impacto? -->

---

## Introdução

### Objetivos

1. Qual é o custo computacional dos esquemas pós-quânticos frente aos equivalentes clássicos em hardware convencional?
2. Os algoritmos pós-quânticos são eficientes o bastante para o uso cotidiano?

---

## Fundamentação Teórica

### Papel do NIST

Estuda, desenvolve e padroniza a criptografia pós-quântica.

Categoriza a proteção imposta pelos algoritmos em 5 níveis

| Nível de Segurança | Referência |
| :----------------: | :--------: |
|      Nível 1       |  AES-128   |
|      Nível 2       |  SHA-256   |
|      Nível 3       |  AES-192   |
|      Nível 4       |  SHA-384   |
|      Nível 5       |  AES-256   |

---

## Trabalhos Relacionados

### Souvatzidaki et al., 2025

Investiga o comportamento dos esquemas pós-quânticos em **protocolos de transporte seguros**.

### HANNA et al., 2024;

Avalia a viabilidade da criptografia pós-quântica em **dispositivos restritos**, como plataformas IoT.

<!-- Os trabalhos existentes se concentram na análise de contextos específicos. Diferentemente dessas abordagens, este estudo avança ao realizar uma avaliação do desempenho em uso comum -->

---

## Metodologia

### Sequência de etapas

![](<assets/img/M(2).png>)

---

## Metodologia

### Benchmark

![](<assets/img/M(2).png>)

- Escrito em C
- Usa bibliotecas de referência
  - OpenSSL (Clássicos)
  - Liboqs (Pós-quânticos)

---

## Metodologia

### 1) Planejar as Métricas

Representam os impactos e comportamentos dos algoritmos na máquina.

| Indicador                              | Unidade |
| -------------------------------------- | ------: |
| Tempo de execução                      |       s |
| Uso médio de CPU                       |       % |
| Uso médio de Memória RAM               |     MiB |
| Tempo por operação (etapas do desafio) |  s / op |

---

## Metodologia

### 2) Definir os Desafios

Amplamente utilizados em sistemas reais.

| Desafio        | Operações                                                |
| -------------- | -------------------------------------------------------- |
| Cifração       | keygen → encaps → kdf → encrypt → decaps → kdf → decrypt |
| Assinatura     | keygen → sign → verify                                   |
| Troca de chave | keygen → encaps → decaps                                 |

---

## Metodologia

### 3) Seleção dos pares de algoritmos

- Resolvem o mesmo desafio.
- Implementados nos niveis 1, 3 e 5 do NIST. <!-- .element: class="fragment" -->
- Submetidos a 250.000 repetições. <!-- .element: class="fragment" -->

| Desafio         | Clássico (OpenSSL) | Pós-quântico (liboqs) |
| --------------- | ------------------ | --------------------- |
| Assinatura      | ECDSA              | DSS                   |
| Troca de chaves | ECDH               | KEM                   |
| Cifração        | ECIES              | McEliece              |

---

## Metodologia

### 4) Execução dos testes

Testes isolados e monitorados

Mesmos recursos por contâiner

| Ferramenta | Função                       |
| ---------- | ---------------------------- |
| Docker     | Ambiente isolado de execução |
| cAdvisor   | Coleta de uso de recursos    |
| Prometheus | Extração das métricas        |
| Grafana    | Dashboards e gráficos        |

---

## Resultados

### Visão Geral

Nos três desafios e nos três níveis:

- O pós-quântico terminou antes do clássico. <!-- .element: class="fragment" -->
- O pós-quântico consumiu menos CPU que o clássico<!-- .element: class="fragment" -->
- Todos consumiram memória RAM praticamente constante (~1–1,5 MiB), exceto o McEliece. <!-- .element: class="fragment" -->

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
    <tr>
      <td>Tempo de Execução</td>
      <td>05 min : 54 seg</td>
      <td>09 min : 09 seg</td>
      <td>09 min : 51 seg</td>
      <td>01 min : 33 seg</td>
      <td>00 min : 58 seg</td>
      <td>00 min : 18 seg</td>
    </tr>
    <tr>
      <td>Consumo Médio da CPU</td>
      <td>86.7%</td>
      <td>91.6%</td>
      <td>90.5%</td>
      <td>68.1%</td>
      <td>54.1%</td>
      <td>30.9%</td>
    </tr>
    <tr>
      <td>Consumo Médio da Memória</td>
      <td>1.34 MiB</td>
      <td>1.38 MiB</td>
      <td>1.35 MiB</td>
      <td>1.39 MiB</td>
      <td>3.15 MiB</td>
      <td>1.19 MiB</td>
    </tr>
  </tbody>
</table>

---

## Resultados

### **ECIES** (_Clássico_) vs **McEliece** (_Pós-Quântico_)

- No nível 5, McEliece é ~9,5× mais rápido.
- A geração de chaves do ECIES é ~10× menor.
- Chave gerada uma vez é o mais próximo do uso real.
- McEliece é o que mais varia consumo de RAM por nível.

![](assets/img/ecies-mcelice.png)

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

## Resultados

### **ECDSA** (_Clássico_) vs **DSS** (_Pós-Quântico_)

- DSS mais rápido em 8 das 9 operações, nos três níveis.
- No nível 1 o ECDSA assina 2,7× mais rápido.
- Quanto maior o nível, maior a vantagem do DSS.
- O nível 3 do ECDSA é 2× mais lento que seu nível 5.

![](assets/img/dss-ecdsa.png)

<!-- | Métrica (nível 5)    |      ECDSA |        DSS |
| -------------------- | ---------: | ---------: |
| Tempo total          | 5 min 54 s | 1 min 33 s |
| Consumo médio de CPU |      86.7% |      68.1% |
| Consumo médio de RAM |   1.34 MiB |   1.39 MiB |
| Geração de chave     |  254.67 µs |   88.48 µs |
| Assinatura           |  391.24 µs |  189.50 µs |
| Verificação          |  753.88 µs |   85.61 µs | -->

---

## Resultados

### **ECDH** (_Clássico_) vs **KEM** (_Pós-Quântico_)

- As três operações do KEM tem custo aproximado.
- No ECDH, encapsular e desencapsular custam 1,8× o keygen.
- O KEM cresce linearmente com a chave (2,1×).
- Difícil medição do KEM pelo minúsculo tempo de execução

![](assets/img/ecdh-kem.png)

<!-- | Métrica (nível 5)    |       ECDH |      KEM |
| -------------------- | ---------: | -------: |
| Tempo total          | 9 min 51 s |     18 s |
| Consumo médio de CPU |      90.5% |    30.9% |
| Consumo médio de RAM |   1.35 MiB | 1.19 MiB |
| Geração de chave     |  251.21 µs | 22.68 µs |
| Encapsulamento       |  460.53 µs | 24.20 µs |
| Desencapsulamento    |  459.77 µs | 27.57 µs | -->

---

## Resultados

### Principais Resultados

- **A principal desvantagem dos pós-quânticos está no tamanho da chave:** _12× / 19,5× / 10.2×_.
- **Diferentes escalonamentos:** _tempo de execução dos pós-quânticos cresce ~2× do nível 1 ao 5, clássicos ~6×._ <!-- .element: class="fragment" -->
- **CPU isolada engana em cargas curtas:** _as execuções do KEM duraram de 8 a 18 s._ <!-- .element: class="fragment" -->
- **Impactos da implementação:** _os três clássicos foram mais lentos no nível 3 que no 5 (curva P-384 sem otimização no OpenSSL)._ <!-- .element: class="fragment" -->

---

## Conclusão

### Respostas às Questões

#### Qual é o custo computacional dos esquemas pós-quânticos frente aos equivalentes clássicos em hardware convencional?

Preparada em processamento; parcial em armazenamento

#### Os algoritmos pós-quânticos são eficientes o bastante para o uso cotidiano?

Sim, com ressalvas que dependem do desafio e do parâmetro

---

## Conclusão

### Principais Descobertas

Migração viável, mas como projeto de engenharia.

- Elevar o nível de segurança não implica necessáriamente em maior custo.
- Não é apenas uma troca de biblioteca, pois exige planejamento, medição e validação.
- Dimensionar orçamento de armazenamento para chaves e textos cifrados maiores.

### Ressalvas

- Ataques físicos, de canal lateral e de injeção de falhas continuam viáveis.
- Contramedidas acrescentam custo que o benchmark não captura.

---

## Conclusão

### Trabalhos Futuros

| Frente         | Próximos passos                                 |
| -------------- | ----------------------------------------------- |
| Algoritmos     | HQC, SLH-DSA e Falcon                           |
| Plataformas    | ARM e IoT de baixo consumo                      |
| Métricas       | Energia, tráfego e latência de handshake em TLS |
| Implementações | Comparar com outras bibliotecas e arquiteturas  |

---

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
