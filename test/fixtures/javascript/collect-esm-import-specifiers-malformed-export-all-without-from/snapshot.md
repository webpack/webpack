## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,14] ;[14,15] import[16,22] string[23,28|24,27]="./a" ;[28,29] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,15]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:14)
```
