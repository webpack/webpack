## tokenizes: tokens

```
import[0,6] string[7,12|8,11]="foo" with[13,17] {[18,19] name[20,24] ,[24,25] string[26,32|27,31]="json" }[33,34] ;[34,35] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[24,25]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:24)
```
