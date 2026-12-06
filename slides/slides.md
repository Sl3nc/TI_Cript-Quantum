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

- Seu computador pessoal ficará mais lento? <!-- .element: class="fragment" -->

- Precisará investir em mais armazenamento? <!-- .element: class="fragment" -->

- Enviar e-mails e mensagens irá demorar mais? <!-- .element: class="fragment" -->

<!-- Destacar a falta de dados para conhecer como sera esse impacto? -->

---

## Introdução

### Objetivos

1. Qual é o custo computacional dos esquemas pós-quânticos frente aos equivalentes clássicos em hardware convencional?
2. Os algoritmos pós-quânticos são eficientes o bastante para o uso cotidiano? <!-- .element: class="fragment" -->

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

| Indicador                | Unidade |
| ------------------------ | ------: |
| Tempo de execução        |       s |
| Uso médio de CPU         |       % |
| Uso médio de Memória RAM |     MiB |
| Tempo por operação (etapas do desafio)       |  s / op |

---

## Metodologia

### 2) Definir os Desafios

Amplamente utilizados em sistemas reais.

| Desafio         | Operações                                                                  |
| --------------- | -------------------------------------------------------------------------- |
| Cifração        | keygen → encaps → kdf → encrypt → decaps → kdf → decrypt                   |
| Assinatura      | keygen → sign → verify                                                     |
| Troca de chave  | keygen → encaps → decaps                                                   |

---

## Metodologia

### 3) Seleção dos pares de algoritmos

- Resolvem o mesmo desafio. 
- Implementados nos niveis 1, 3 e 5 do NIST. <!-- .element: class="fragment" -->
- Submetidos a 250.000 repetições. <!-- .element: class="fragment" -->

| Desafio         | Tradicional (OpenSSL) | Pós-quântico (liboqs) |
| --------------- | --------------------- | --------------------- |
| Assinatura      | ECDSA                 | DSS                   |
| Troca de chaves | ECDH                  | KEM                   |
| Cifração        | ECIES                 | McEliece              |

---

## Metodologia

### 4) Execução dos testes

Testes isolados e monitorados

Mesmos recursos por contâiner

| Ferramenta | Função                        |
| ---------- | ----------------------------- |
| Docker     | Ambiente isolado de execução  |
| cAdvisor   | Coleta de uso de recursos     |
| Prometheus | Extração das métricas         |
| Grafana    | Dashboards e gráficos         |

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

### ECIES vs McEliece

- McEliece varia consumo de RAM por nível.
- McEliece ~9,5× mais rápido no total: ~89,4% menos tempo de CPU.
- Keygen custa 204,37 ms, mas responde por só 0,17% a 0,35% do ciclo (chave gerada uma vez).
- Memória média 3,15 MiB contra 1,38 MiB; chave chega a ~1,29 MiB (133 B no ECIES).
- O preço da resistência quântica está em gerar, armazenar e transmitir chaves, não em cifrar.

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

### ECDSA vs DSS

- DSS ~3,8× mais rápido no ciclo completo, com memória equivalente.
- Verificação 3,0×, 16,8× e 8,8× mais rápida nos 3 níveis.
- Nível 1: ECDSA assina 2,7× mais rápido (35,83 µs contra 96,36 µs).
- ECDSA cresce ~7,4× do nível 1 ao 5; DSS, ~2,3×.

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

### ECDH vs KEM

- Maior vantagem do estudo: KEM 12×, 105× e 33× mais rápido nos níveis 1, 3 e 5.
- Nível 5: keygen ~11×, encapsulamento ~19× e desencapsulamento ~17× mais rápidos.
- As três operações do KEM custam o mesmo (~23 a 28 µs).
- Contrapartida: chave pública ~12× maior.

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

- Ganho vem da implementação: os três clássicos foram mais lentos no nível 3 que no 5 (curva P-384 sem otimização no OpenSSL).
- Níveis 1 e 5 comparam melhor; benchmark de PQC deve ser lido junto da implementação. <!-- .element: class="fragment" -->
- A vantagem sai do processador e vai para armazenamento e transmissão. <!-- .element: class="fragment" -->
- CPU isolada engana em cargas curtas: as execuções do KEM duraram de 8 a 18 s. <!-- .element: class="fragment" -->

---

## Conclusão

### Respostas às Questões

| Questão                                                                                                                 | Resposta                                                  |
| ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Qual é o **custo computacional dos esquemas pós-quânticos** frente aos equivalentes clássicos em hardware convencional? | Preparada em processamento; parcial em armazenamento      |
| Os algoritmos pós-quânticos **são eficientes o bastante** para o uso cotidiano?                                         | Sim, com ressalvas que dependem do desafio e do parâmetro |

---

## Conclusão

### Principais Descobertas

Migração viável, mas como projeto de engenharia

- Elevar o nível de segurança não implica necessáriamente em maior custo;
- Não tratar como troca de biblioteca, pois exige planejamento, medição e validação; <!-- .element: class="fragment" -->
- Dimensionar orçamento de armazenamento para chaves e textos cifrados maiores. <!-- .element: class="fragment" -->


### Ressalvas <!-- .element: class="fragment" -->
- Ataques físicos, de canal lateral e de injeção de falhas continuam viáveis; <!-- .element: class="fragment" -->
- Contramedidas acrescentam custo que o benchmark não captura. <!-- .element: class="fragment" -->

---

## Conclusão

### Trabalhos Futuros

| Frente         | Próximos passos                                 |
| -------------- | ----------------------------------------------- |
| Algoritmos     | HQC, SLH-DSA e Falcon                           |
| Plataformas    | ARM e IoT de baixo consumo                      |
| Métricas       | Energia, tráfego e latência de handshake em TLS |
| implementações | Comparar com outras bibliotecas e arquiteturas  |

---

## Principais Referências
