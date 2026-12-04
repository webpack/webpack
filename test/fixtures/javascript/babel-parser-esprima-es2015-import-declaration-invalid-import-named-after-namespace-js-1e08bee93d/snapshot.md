## tokenizes: tokens

```
import[0,6] *[7,8] name[9,11] name[12,15] ,[15,16] {[17,18] name[18,21] }[21,22] name[23,27] string[28,33|29,32]="foo" ;[33,34] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:15)
```
