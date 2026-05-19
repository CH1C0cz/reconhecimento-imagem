def calculate_list_statistics(numbers):
    """
    Calcula estatísticas básicas de uma lista de números: total, média, máximo e mínimo.

    Args:
        numbers (list): Lista de números.

    Returns:
        tuple: (total, average, maximum, minimum)
    """
    if not numbers:
        raise ValueError("A lista não pode estar vazia")

    total = sum(numbers)
    average = total / len(numbers)
    maximum = max(numbers)
    minimum = min(numbers)

    return total, average, maximum, minimum

# Exemplo de uso
data = [23, 7, 45, 2, 67, 12, 89, 34, 56, 11]
total, average, maximum, minimum = calculate_list_statistics(data)
print("Total:", total)
print("Média:", average)
print("Maior:", maximum)
print("Menor:", minimum)