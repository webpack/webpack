## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] while[14,19] ([20,21] name[21,22] </>/<=/>=[23,24] num[25,27] )[27,28] name[29,30] _=[31,33] error[35,35]:invalid-or-unexpected-token end=35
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
