## tokenizes: tokens

```
import[0,6] ([6,7] )[7,8] ;[8,9] import[10,16] ([16,17] string[17,29|18,28]="./foo.json" ,[29,30] {[31,32] with[33,37] :[37,38] {[39,40] name[41,45] :[45,46] string[47,53|48,52]="json" }[53,54] }[55,56] ,[56,57] string[58,71|59,70]="unsupported" )[71,72] ;[72,73] end=74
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
