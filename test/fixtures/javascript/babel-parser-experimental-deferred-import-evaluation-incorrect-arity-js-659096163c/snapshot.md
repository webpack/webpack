## tokenizes: tokens

```
import[0,6] .[6,7] name[7,12] ([12,13] )[13,14] ;[14,15] import[16,22] .[22,23] name[23,28] ([28,29] string[29,34|30,33]="foo" ,[34,35] name[36,39] ,[39,40] name[41,44] )[44,45] ;[45,46] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:13)
```
