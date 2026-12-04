## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] )[8,9] =>[10,12] ([13,14] name[14,19] name[20,21] !/~[21,22] )[22,23] **[24,26] num[27,28] ;[28,29] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,22]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:21)
```
