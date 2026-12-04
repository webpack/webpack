## tokenizes: tokens

```
+/-[0,1] num[1,2] **[3,5] num[6,7] ;[7,8] end=9
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,5]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:3)
```
