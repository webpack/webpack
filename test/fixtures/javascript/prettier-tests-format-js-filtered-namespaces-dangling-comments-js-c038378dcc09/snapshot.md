## tokenizes: tokens

```
import[0,6] {[7,8] comment[9,18|11,16|9,11]/* }[19,20] name[21,23] name[24,26] name[27,31] string[32,35|33,34]="x" ;[35,36] import[37,43] {[44,45] comment[46,55|48,53|46,48]/* }[56,57] name[58,60] name[61,63] name[64,68] string[69,72|70,71]="x" ;[72,73] import[74,80] {[81,82] comment[83,89|85,89|83,85]// }[91,92] name[93,95] name[96,98] name[99,103] string[104,107|105,106]="x" ;[107,108] import[109,115] {[116,117] comment[118,124|120,124|118,120]// }[126,127] name[128,130] name[131,133] name[134,138] string[139,142|140,141]="x" ;[142,143] end=144
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,23]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:21)
```
