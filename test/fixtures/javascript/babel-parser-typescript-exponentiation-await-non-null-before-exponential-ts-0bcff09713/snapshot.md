## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] )[8,9] =>[10,12] name[13,18] name[19,20] !/~[20,21] **[22,24] num[25,26] ;[26,27] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,21]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:20)
```
