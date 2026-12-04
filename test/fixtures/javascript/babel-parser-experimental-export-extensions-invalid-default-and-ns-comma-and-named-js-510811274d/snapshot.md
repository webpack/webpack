## tokenizes: tokens

```
export[0,6] name[7,8] ,[8,9] *[10,11] name[12,14] name[15,17] ,[17,18] {[19,20] name[21,22] }[23,24] name[25,29] string[30,33|31,32]="x" ;[33,34] end=35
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
