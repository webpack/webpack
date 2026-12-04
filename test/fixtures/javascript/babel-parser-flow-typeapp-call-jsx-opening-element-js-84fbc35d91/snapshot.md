## tokenizes: tokens

```
comment[0,8|2,8|0,2]// </>/<=/>=[9,10] name[10,19] </>/<=/>=[19,20] name[20,21] </>/<=/>=[21,22] error[23,24]:unterminated-reg-exp end=23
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
