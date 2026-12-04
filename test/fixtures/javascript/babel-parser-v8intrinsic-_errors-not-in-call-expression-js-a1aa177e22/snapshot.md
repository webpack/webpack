## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] %[10,11] name[11,21] ;[21,22] name[23,24] ([24,25] name[25,28] )[28,29] ;[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
