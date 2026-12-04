## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,4] </>/<=/>=[4,5] {[5,6] </>/<=/>=[6,7] name[7,10] {[11,12] ...[12,15] name[15,19] }[19,20] /[21,22] </>/<=/>=[22,23] }[23,24] </>/<=/>=[24,25] error[26,30]:unterminated-reg-exp end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,1]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:0)
```
