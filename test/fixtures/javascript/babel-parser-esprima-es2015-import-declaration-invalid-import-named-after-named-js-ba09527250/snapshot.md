## tokenizes: tokens

```
import[0,6] {[7,8] name[8,11] }[11,12] ,[12,13] {[14,15] name[15,18] }[18,19] name[20,24] string[25,30|26,29]="foo" ;[30,31] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
