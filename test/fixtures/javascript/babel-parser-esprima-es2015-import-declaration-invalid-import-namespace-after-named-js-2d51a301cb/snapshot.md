## tokenizes: tokens

```
import[0,6] {[7,8] name[8,11] }[11,12] ,[12,13] *[14,15] name[16,18] name[19,22] name[23,27] string[28,33|29,32]="foo" ;[33,34] end=35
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
