## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] ,[10,11] name[12,13] }[14,15] name[16,18] name[19,21] name[22,26] string[27,30|28,29]="x" ;[30,31] import[32,38] {[39,40] name[41,42] ,[42,43] }[44,45] name[46,48] name[49,52] name[53,57] string[58,61|59,60]="x" ;[61,62] end=63
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,18]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:16)
```
