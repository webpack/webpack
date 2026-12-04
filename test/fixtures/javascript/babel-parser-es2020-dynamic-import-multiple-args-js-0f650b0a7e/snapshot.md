## tokenizes: tokens

```
import[0,6] ([6,7] string[7,14|8,13]="hello" ,[14,15] string[16,23|17,22]="world" ,[23,24] string[25,28|26,27]="!" )[28,29] ;[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[25,28]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:25)
```
