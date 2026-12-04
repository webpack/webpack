## tokenizes: tokens

```
name[0,1] +/-[2,3] </>/<=/>=[4,5] </>/<=/>=[5,6] name[6,7] </>/<=/>=[7,8] error[9,11]:unterminated-reg-exp end=9
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,5]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:4)
```
