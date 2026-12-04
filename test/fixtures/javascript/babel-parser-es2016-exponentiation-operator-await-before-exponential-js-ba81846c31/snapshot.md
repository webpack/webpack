## tokenizes: tokens

```
name[0,5] ([6,7] )[7,8] =>[9,11] name[12,17] num[18,19] **[20,22] num[23,24] ;[24,25] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,22]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:20)
```
