## tokenizes: tokens

```
export[0,6] name[7,8] ,[8,9] *[10,11] name[12,14] name[15,17] {[18,19] name[20,21] }[22,23] name[24,28] string[29,32|30,31]="x" ;[32,33] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
