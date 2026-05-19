# Depuração do Código debug.py

Este documento descreve os erros encontrados em `debug.py`, as correções aplicadas e o motivo de cada ajuste.

## Erros identificados

1. Erro de sintaxe no `input` de `item1`
   - Linha original: `item1 = float(input(Preço do item 1? ))`
   - Problema: a string do prompt não estava entre aspas, gerando erro de sintaxe.
   - Correção: `item1 = float(input("Preço do item 1? "))`

2. Uso incorreto de tipo para `desconto_cupom`
   - Linha original: `desconto_cupom = (input("Você tem um cupom de desconto? (Digite o percentual ou 0): "))`
   - Problema: `desconto_cupom` ficou como string, e depois foi usado em cálculo numérico, o que causa erro de tipo.
   - Correção: converter para `float` com `desconto_cupom = float(input(...))`

3. Falha no `print` do item 2
   - Linha original: `print(" Item 2:        R$ {total_item2:.2f}")`
   - Problema: faltou o prefixo `f` na string formatada, então o valor não era interpolado.
   - Correção: `print(f" Item 2:        R$ {total_item2:.2f}")`

4. Indentação incorreta no bloco `if desconto_cupom > 0:` 
   - Linha original:
     ```python
     if desconto_cupom > 0: 
     print(f" Desconto ({desconto_cupom:.0f}%): -R$ {desconto:.2f}")
     ```
   - Problema: a linha do `print` não estava indentada, causando erro de indentação.
   - Correção: indentar o bloco interno:
     ```python
     if desconto_cupom > 0:
         print(...)
     ```

## Correções aplicadas

- Todos os prompts `input()` passaram a ter strings corretamente delimitadas por aspas.
- `desconto_cupom` foi convertido para `float` antes de ser usado em cálculos.
- A impressão do valor do item 2 foi corrigida para usar f-string com interpolação de variáveis.
- O bloco condicional do desconto foi corretamente identado.
- O cálculo do total final foi mantido, e a formatação da linha do total foi simplificada para `f"{total:.2f}"`.

## Resultado final

O código agora lê corretamente os valores dos itens, calcula subtotal, imposto, desconto e total, e exibe todas as informações formatadas corretamente.

### Código corrigido

```python
# ENTRADA DE DADOS
cliente = input("Qual é seu nome? ")

qtd1 = int(input("Quantidade do item 1: "))
item1 = float(input("Preço do item 1? "))

qtd2 = int(input("Quantidade do item 2: "))
item2 = float(input("Preço do item 2? "))

qtd3 = int(input("Quantidade do item 3: "))
item3 = float(input("Preço do item 3? "))

# CÁLCULOS DOS ITENS
total_item1 = qtd1 * item1
total_item2 = qtd2 * item2
total_item3 = qtd3 * item3

subtotal = total_item1 + total_item2 + total_item3
imposto = subtotal * 0.10

# DESCONTO
desconto_cupom = float(input("Você tem um cupom de desconto? (Digite o percentual ou 0): "))
desconto = subtotal * (desconto_cupom / 100)

# TOTAL FINAL
total = subtotal + imposto - desconto

# EXIBIÇÃO
linha = "=" * 31
separador = "-" * 31

print(linha)
print(f" Cliente: {cliente}")
print(linha)
print(f" Item 1:        R$ {total_item1:.2f}")
print(f" Item 2:        R$ {total_item2:.2f}")
print(f" Item 3:        R$ {total_item3:.2f}")
print(separador)
print(f" Subtotal:      R$ {subtotal:.2f}")
print(f" Imposto (10%): R$ {imposto:.2f}")

if desconto_cupom > 0:
    print(f" Desconto ({desconto_cupom:.0f}%): -R$ {desconto:.2f}")

print(linha)
print(f" TOTAL:         R$ {total:.2f}")
print(linha)
```
