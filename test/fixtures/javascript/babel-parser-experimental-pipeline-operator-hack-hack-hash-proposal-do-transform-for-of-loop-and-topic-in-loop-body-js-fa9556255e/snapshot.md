## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] for[14,17] ([18,19] name[19,20] name[21,23] name[24,32] )[32,33] error[35,35]:invalid-or-unexpected-token end=35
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
