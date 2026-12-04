## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] ?[8,9] :[9,10] name[11,17] )[17,18] :[18,19] name[20,23] =>[24,26] name[27,28] ;[28,29] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
