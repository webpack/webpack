## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([17,18] )[18,19] {[20,21] return[24,30] name[31,32] |[33,34] </>/<=/>=[34,35] name[36,41] error[43,43]:invalid-or-unexpected-token end=43
```

## parses: tree

```
undefined
```

## parses: errors

```
error[34,35]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:12)
```
