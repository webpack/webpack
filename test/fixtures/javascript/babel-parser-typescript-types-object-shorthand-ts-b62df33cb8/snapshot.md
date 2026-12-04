## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] {[14,15] name[18,21] </>/<=/>=[21,22] name[22,23] extends[24,31] {[32,33] name[34,36] :[36,37] name[38,44] }[45,46] </>/<=/>=[46,47] ([47,48] name[48,53] :[53,54] name[55,56] )[56,57] {[58,59] comment[64,80|66,80|64,66]// }[83,84] }[85,86] ;[86,87] end=88
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,22]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:5)
```
