# Criptografia pós-quântica: Impactos No Uso Comum

Pedro Henrique Resende Menezes — Sistemas de Informação

Thiago Caetano Dantas — Sistemas de Informação

Sinaide Bezerra Nunes — Orientador

> PUC Minas · Instituto de Ciências Exatas e Informática

---

<!-- Contexto -->

## A criptografia

Protege o sigilo, a integridade e a autenticidade das comunicações digitais

Necessária desde o home banking às mensagens pessoais.

---

## A proteção não é permanente

**84% das organizações** acreditam que pelo menos parte de seus dados criptografados já está vulnerável a ataques de “colha agora, decifre depois”.

_Pesquisa com 1.001 decisores de TI e cibersegurança nos EUA, Reino Unido e Austrália (DigiCert/Propeller Insights, 2026). [Fonte](https://digicert.com/news/quantum-security-deployment-remains-stuck)_

---

## A computação quântica 

Área de conhecimento que desenvolve computadores e algoritmos quânticos

Viabiliza ataques capazes de comprometer algoritmos de criptografia amplamente utilizados.

- **Algoritmo de Shor**: Ameaça RSA, ECC e Diffie-Hellman.

<!-- "Isso dá abertura a novos ataques como..." -->

---

<!-- Como isso chega ao usuário -->

## Harvest now, decrypt later

Captura dados criptografados para decifra-los quando computadores quânticos estiverem acessíveis.

Válido para qualquer uso convencional de redes

<!-- Primeira porcentagem também pode vir aqui -->

---

## Criptografia pós-quântica (PQC)

Resiste à ameaça dos algoritmos quânticos


---

## No cotidiano, a migração já começou

**Mais de 65% do tráfego humano atendido pela Cloudflare já usa criptografia pós-quântica**. _[Fonte: Cloudflare, 2026](https://blog.cloudflare.com/post-quantum-roadmap/). O percentual se refere à rede da empresa, não à internet inteira._

---

## Objetivo da pesquisa

1. Qual é o custo computacional dos esquemas pós-quânticos frente aos equivalentes clássicos em hardware convencional? <!-- .element: class="fragment" -->
2. Os algoritmos pós-quânticos são eficientes o bastante para o uso cotidiano? <!-- .element: class="fragment" -->

---

<!--
*Fundamentação teórica*

## Papel do Nist e sua categorização

CATEGORIAS DE SEGURANÇA DO NIST

| Nível | Referência |
| :---: | :---: |
| Nível 1 | AES-128 |
| Nível 2 | SHA-256 |
| Nível 3 | AES-192 |
| Nível 4 | SHA-384 |
| Nível 5 | AES-256 |

-->

<!-- _Trabalhos relacionados_ -->

## O que a literatura já mostrou

### Dispositivos restritos

O desempenho varia entre ARM Cortex-M e x86; exige reduzir RAM e comprimir chaves.

Hanna et al., 2024 · Abbasi et al., 2025

---

## O que a literatura já mostrou

### Migração organizacional

Implantação híbrida viável, com latência comparável à clássica.

Souvatzidaki et al., 2025

---

<!-- _Metodologia_ -->

# Metodologia

[](<assets/img/M(2).png>)

--- 

## Metodologia

[](<assets/img/M(2).png>)

- Escrito em C
- Bibliotecas de referência: 
  - OpenSSL (Clássicos)
  - Liboqs (Pós-Quânticos)

---

<!-- _Etapas 1_ -->

## Planejar as Métricas

| Indicador                | Unidade |
| ------------------------ | ------: |
| Tempo de execução        |       s |
| Uso médio de CPU         |       % |
| Uso médio de Memória RAM |     MiB |
| Tempo por operação       |  s / op |

---

<!-- _Etapa 2_ -->

## Definir os Desafios

- **Assinatura de mensagens** — gerar chave → assinar → verificar
- **Troca de chaves** — gerar chaves → derivar segredo comum
- **Cifração / decifração (PKE)** — gerar chave → cifrar → decifrar

---

<!-- _Etapa 3_ -->

## Seleção dos pares de algoritmos

- **Mesmo desafio** — Os dois algoritmos resolvem o mesmo problema.
- **Nível 1, 3 e 5 do NIST** — Diferentes exigências criptográficas
- 250.000 repetições, pois...

 ## Seleção dos pares de algoritmos

| Desafio         | Tradicional (OpenSSL) | Pós-quântico (liboqs) |
| --------------- | --------------------- | --------------------- | 
| Assinatura      | ECDSA                 | DSS                   |  
| Troca de chaves | ECDH                  | KEM                   |   
| Cifração (PKE)  | ECIES                 | McEliece              |   



---

<!-- _Etapa 4 · Execução dos testes_ -->

## Testes isolados e monitorados

- **Docker** — Ambiente isolado de execução
- **cAdvisor** — coleta de uso de recursos
- **Prometheus** — extração das métricas
- **Grafana** — dashboards e gráficos

**Hardware fixo por contêiner**

---

<!-- _Resultados_ -->

## Visão geral dos resultados

- Pós-quântico igual ou mais rápido nos três desafios.
- Em nenhum cenário o pós-quântico consumiu mais CPU.
- Única exceção: assinatura ECDSA no nível 1, 2,7× mais rápida que a do DSS.

| Desafio         | Clássico |       Tempo | Pós-quântico | Tempo |
| --------------- | -------- | ----------: | ------------ | ----: |
| Assinatura      | ECDSA    |  5 min 54 s | DSS          | 1 min 33 s |
| Troca de chaves | ECDH     |  9 min 51 s | KEM          |       18 s |
| Cifração        | ECIES    |  9 min 09 s | McEliece     |       58 s |

---

<!-- _Resultados_ -->

## ECDSA vs DSS

- DSS ~3,8× mais rápido no ciclo completo, com memória equivalente.
- Verificação 3,0×, 16,8× e 8,8× mais rápida nos níveis 1, 3 e 5.
- Nível 1: ECDSA assina 2,7× mais rápido (35,83 µs contra 96,36 µs), mas o ciclo empata (48 s contra 41 s).
- ECDSA cresce ~7,4× do nível 1 ao 5; DSS, ~2,3×.

| Métrica (nível 5)    |     ECDSA |        DSS |
| -------------------- | --------: | ---------: |
| Tempo total          | 5 min 54 s | 1 min 33 s |
| Consumo médio de CPU |     86.7% |      68.1% |
| Consumo médio de RAM |  1.34 MiB |   1.39 MiB |
| Geração de chave     | 254.67 µs |   88.48 µs |
| Assinatura           | 391.24 µs |  189.50 µs |
| Verificação          | 753.88 µs |   85.61 µs |



---

<!-- _Resultados_ -->

## ECIES vs McEliece

- McEliece ~9,5× mais rápido no total: ~89,4% menos tempo de CPU.
- Keygen custa 204,37 ms, mas responde por só 0,17% a 0,35% do ciclo (chave gerada uma vez).
- Memória média 3,15 MiB contra 1,38 MiB; chave chega a ~1,29 MiB (133 B no ECIES).
- O preço da resistência quântica está em gerar, armazenar e transmitir chaves, não em cifrar.

| Métrica (nível 5)      |    ECIES | McEliece |
| ---------------------- | -------: | -------: |
| Tempo total            | 9 min 09 s |     58 s |
| Consumo médio de CPU   |    91.6% |    54.1% |
| Consumo médio de RAM   | 1.38 MiB | 3.15 MiB |
| Geração de chave       | 263.08 µs | 204.37 ms |
| Encapsulamento         | 475.96 µs |  78.14 µs |
| Desencapsulamento      | 475.59 µs | 148.59 µs |
| Cifragem / decifragem  | 2.50 / 2.08 µs | 1.45 / 1.50 µs |



---

<!-- _Resultados_ -->

## ECDH vs KEM

- Maior vantagem do estudo: KEM 12×, 105× e 33× mais rápido nos níveis 1, 3 e 5.
- Nível 5: keygen ~11×, encapsulamento ~19× e desencapsulamento ~17× mais rápidos.
- As três operações do KEM custam o mesmo (~23 a 28 µs); no ECDH dependem de multiplicação escalar.
- Contrapartida: chave pública ~12× maior — custo de tráfego que o benchmark não mede.

| Métrica (nível 5)  |     ECDH |     KEM |
| ------------------ | -------: | ------: |
| Tempo total        | 9 min 51 s |    18 s |
| Consumo médio de CPU |   90.5% |   30.9% |
| Consumo médio de RAM | 1.35 MiB | 1.19 MiB |
| Geração de chave   | 251.21 µs | 22.68 µs |
| Encapsulamento     | 460.53 µs | 24.20 µs |
| Desencapsulamento  | 459.77 µs | 27.57 µs |



---

<!-- _Resultados_ -->

## Discussão dos resultados

- Ganho vem da implementação: os três clássicos foram mais lentos no nível 3 que no 5 (curva P-384 sem otimização no OpenSSL).
- Níveis 1 e 5 comparam melhor; benchmark de PQC deve ser lido junto da implementação.
- A vantagem sai do processador e vai para armazenamento e transmissão.
- Rotação frequente de chaves inverteria o resultado do McEliece.
- CPU isolada engana em cargas curtas: as execuções do KEM duraram de 8 a 18 s.

| Desafio         | Ganho no nível 5    | Custo deslocado         |
| --------------- | ------------------- | ----------------------- |
| Assinatura      | 3,8× (DSS)          | Chave ~20× maior        |
| Troca de chaves | 33× (KEM, 12–105×)  | Chave pública ~12× maior |
| Cifração        | 9,5× (McEliece)     | Chave de até ~1,29 MiB  |

---

<!-- _Conclusão_ -->

## Respostas às questões de pesquisa

| Questão | Resposta |
| --- | --- |
| Custo computacional | Preparada em processamento; parcial em armazenamento, banda e maturidade |
| Eficiência no uso cotidiano | Sim, com ressalvas que dependem do desafio e do parâmetro |

250 mil ciclos por desafio, níveis 1, 3 e 5, contêineres idênticos.

- Pós-quânticos mais rápidos nos três desafios no ciclo completo.
- Ganho desloca o custo para chaves e textos cifrados maiores.
- Única vantagem clássica: assinatura ECDSA no nível 1.

---

<!-- _Conclusão_ -->

## Migração viável, mas como projeto de engenharia

| Recomendação | Motivo |
| --- | --- |
| Implantação híbrida | Etapa intermediária para reduzir risco |
| Orçar banda e armazenamento | Chaves de até 1,29 MiB; chave pública ~12× maior |
| Escolher o parâmetro por perfil de carga | Elevar o nível não implica maior custo |
| Não tratar como troca de biblioteca | Exige planejamento, medição e validação |

- Desempenho não equivale a segurança de implantação.
- Ataques físicos, de canal lateral e de injeção de falhas continuam viáveis.
- Contramedidas acrescentam custo que o benchmark não captura.

---

<!-- _Conclusão_ -->

## Trabalhos futuros

| Frente | Próximos passos |
| --- | --- |
| Algoritmos | HQC, SLH-DSA e Falcon |
| Plataformas | ARM e IoT de baixo consumo |
| Métricas | Energia, tráfego e latência de handshake em TLS |
| Reprodutibilidade | Código e instrumentação por etapa já disponíveis |

- Comparar com outras bibliotecas e arquiteturas, além das implementações de referência.
- Ir além do hardware único usado neste estudo.
