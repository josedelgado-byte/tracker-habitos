# Benchmark de Algoritmos de Ordenamiento (H4.3)

Resultados obtenidos al ejecutar `npm run bench` en **Tracker de Habitos**:

| Tamano (n) | Burbuja O(n^2) | Mergesort | Quicksort | Array.prototype.sort |
| :--- | :---: | :---: | :---: | :---: |
| 1.000 | 10.4 ms | 1.3 ms | 1.9 ms | 0.4 ms |
| 10.000 | 238.2 ms | 8.5 ms | 3.0 ms | 3.4 ms |
| 100.000 | omitido (~23.8s) | 45.2 ms | 15.2 ms | 31.4 ms |

## Grafico (n = 10.000)

Burbuja O(n^2)       | ████████████████████████████████████████ 238.2 ms
Mergesort O(n log n) | ██                                         8.5 ms
Array.prototype.sort | █                                          3.4 ms
Quicksort O(n log n) | █                                          3.0 ms

## Notacion Big-O

- **Bubble Sort:** O(n) mejor caso, O(n^2) promedio y peor caso, espacio O(1), estable.
- **Merge Sort:** O(n log n) en todos los casos, espacio O(n), estable.
- **Quick Sort:** O(n log n) mejor y promedio, O(n^2) peor caso, espacio O(log n), no estable.
- **Array.prototype.sort:** O(n) mejor caso, O(n log n) promedio y peor caso, estable.

## Conclusion

Bubble Sort escala de forma cuadratica (238.2 ms en 10.000 elementos). Merge Sort (45.2 ms en 100.000) y Quick Sort (15.2 ms en 100.000) escalan en O(n log n), destacando Quick Sort por su menor tiempo de ejecucion en 100.000 registros y menor uso de memoria auxiliar.
