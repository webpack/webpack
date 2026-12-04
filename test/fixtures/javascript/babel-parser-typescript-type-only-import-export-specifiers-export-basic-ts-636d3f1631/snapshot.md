## tokenizes: tokens

```
export[0,6] {[7,8] name[9,13] name[14,15] ,[15,16] name[17,21] name[22,23] ,[23,24] name[25,29] name[30,31] }[32,33] name[34,38] string[39,44|40,43]="foo" ;[44,45] end=46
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
