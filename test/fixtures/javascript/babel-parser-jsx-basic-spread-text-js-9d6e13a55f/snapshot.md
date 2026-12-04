## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,2] </>/<=/>=[2,3] {[3,4] ...[5,8] name[8,9] }[10,11] name[11,12] </>/<=/>=[12,13] error[14,16]:unterminated-reg-exp end=14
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
