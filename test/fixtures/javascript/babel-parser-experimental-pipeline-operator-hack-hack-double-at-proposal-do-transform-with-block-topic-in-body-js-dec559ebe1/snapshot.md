## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] with[14,18] ([19,20] {[20,21] }[21,22] )[22,23] error[24,24]:invalid-or-unexpected-token end=24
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
