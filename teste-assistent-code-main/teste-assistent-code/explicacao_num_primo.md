# Explicação da Função `is_prime`

Esta função verifica se um número inteiro é primo. Um número primo é um número maior que 1 que não tem divisores positivos além de 1 e ele mesmo.

## Código Completo

```python
def is_prime(n):
    """
    Verifica se um número é primo.
    
    Args:
        n (int): O número a ser verificado.
    
    Returns:
        bool: True se o número for primo, False caso contrário.
    """
    if n <= 1:
        return False
    if n <= 3:
        return True
    if n % 2 == 0 or n % 3 == 0:
        return False
    i = 5
    while i * i <= n:
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 6
    return True
```

## Explicação Linha a Linha

1. `def is_prime(n):`  
   Define a função chamada `is_prime` que recebe um parâmetro `n` (o número a ser verificado).

2-10. `""" ... """`  
   Docstring da função, explicando o que ela faz, os argumentos e o retorno.

11. `if n <= 1:`  
   Verifica se `n` é menor ou igual a 1. Números menores ou iguais a 1 não são primos.

12. `return False`  
   Retorna `False` se `n` for menor ou igual a 1.

13. `if n <= 3:`  
   Verifica se `n` é menor ou igual a 3. Os números 2 e 3 são primos.

14. `return True`  
   Retorna `True` para 2 e 3, pois são primos.

15. `if n % 2 == 0 or n % 3 == 0:`  
   Verifica se `n` é divisível por 2 ou 3. Se for, não é primo (exceto 2 e 3, que já foram tratados).

16. `return False`  
   Retorna `False` se `n` for divisível por 2 ou 3.

17. `i = 5`  
   Inicializa a variável `i` com 5, que será usada para testar divisores maiores.

18. `while i * i <= n:`  
   Loop que continua enquanto `i` ao quadrado for menor ou igual a `n`. Isso otimiza o teste, pois não precisamos verificar divisores maiores que a raiz quadrada de `n`.

19. `if n % i == 0 or n % (i + 2) == 0:`  
   Verifica se `n` é divisível por `i` ou por `i + 2`. Isso testa apenas números ímpares (já que pares foram excluídos), pulando de 2 em 2.

20. `return False`  
   Retorna `False` se encontrar um divisor.

21. `i += 6`  
   Incrementa `i` em 6 para pular para o próximo número ímpar não múltiplo de 3 (otimização para números da forma 6k ± 1).

22. `return True`  
   Se nenhum divisor for encontrado, retorna `True`, indicando que `n` é primo.