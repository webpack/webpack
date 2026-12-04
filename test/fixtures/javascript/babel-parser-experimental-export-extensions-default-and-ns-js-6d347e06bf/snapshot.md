## tokenizes: tokens

```
export[0,6] name[7,8] ,[8,9] *[10,11] name[12,14] name[15,16] name[17,21] string[22,28|23,27]="test" ;[28,29] end=30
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
