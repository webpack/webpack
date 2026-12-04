## tokenizes: tokens

```
name[0,5] ([6,7] ...[7,10] name[10,14] ?[14,15] :[15,16] name[17,20] )[20,21] =>[22,24] {[25,26] }[26,27] ;[27,28] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:15)
```
