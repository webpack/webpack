## tokenizes: tokens

```
comment[0,8|2,8|0,2]// ([9,10] class[10,15] extends[16,23] name[24,25] <</>>/>>>[25,27] name[27,28] </>/<=/>=[28,29] ([29,30] name[30,31] :[31,32] name[33,34] )[34,35] =>[36,38] void[39,43] </>/<=/>=[43,44] {[45,46] }[46,47] )[47,48] ;[48,49] end=50
```

## parses: tree

```
undefined
```

## parses: errors

```
error[25,27]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:16)
```
