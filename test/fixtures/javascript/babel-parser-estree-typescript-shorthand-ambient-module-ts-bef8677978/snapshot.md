## tokenizes: tokens

```
name[0,7] name[8,14] string[15,31|16,30]="hot-new-module" ;[31,32] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,14]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:8)
```
