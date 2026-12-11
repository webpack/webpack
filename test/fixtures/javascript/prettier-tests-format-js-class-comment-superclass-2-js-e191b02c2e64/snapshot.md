## tokenizes: tokens

```
class[0,5] name[6,9] extends[10,17] ([18,19] comment[19,26|21,24|19,21]/* </>/<=/>=[27,28] name[28,31] /[32,33] </>/<=/>=[33,34] )[34,35] {[36,37] }[37,38] class[39,44] name[45,48] extends[49,56] ([57,58] comment[58,65|60,63|58,60]/* comment[65,86|67,84|65,67]/* </>/<=/>=[87,88] name[88,91] /[92,93] </>/<=/>=[93,94] )[94,95] {[96,97] }[97,98] class[99,104] name[105,108] extends[109,116] ([117,118] comment[118,125|120,123|118,120]/* </>/<=/>=[126,127] </>/<=/>=[127,128] </>/<=/>=[128,129] error[130,135]:unterminated-reg-exp end=130
```

## parses: tree

```
undefined
```

## parses: errors

```
error[27,28]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:27)
```
