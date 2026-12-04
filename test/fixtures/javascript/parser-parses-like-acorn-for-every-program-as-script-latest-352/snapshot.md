## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,5] ${[5,7] }[7,8] template[8,8] `[8,9] end=9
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
