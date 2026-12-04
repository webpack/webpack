## tokenizes: tokens

```
comment[0,8|2,8|0,2]// </>/<=/>=[9,10] name[10,19] <</>>/>>>[19,21] name[21,22] </>/<=/>=[22,23] ([23,24] name[24,25] :[25,26] name[27,28] )[28,29] =>[30,32] void[33,37] </>/<=/>=[37,38] error[40,41]:unterminated-reg-exp end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:0)
```
