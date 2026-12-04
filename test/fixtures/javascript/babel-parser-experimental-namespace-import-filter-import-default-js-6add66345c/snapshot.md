## tokenizes: tokens

```
import[0,6] name[7,8] ,[8,9] {[10,11] name[12,13] }[14,15] name[16,18] name[19,21] name[22,26] string[27,30|28,29]="x" ;[30,31] end=32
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
