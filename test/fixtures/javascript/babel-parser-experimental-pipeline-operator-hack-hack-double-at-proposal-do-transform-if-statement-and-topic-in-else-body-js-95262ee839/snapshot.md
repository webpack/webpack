## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] if[14,16] ([17,18] name[18,21] )[21,22] null[23,27] ;[27,28] else[29,33] if[34,36] ([37,38] name[38,40] )[40,41] error[42,42]:invalid-or-unexpected-token end=42
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
