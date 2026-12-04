## tokenizes: tokens

```
import[0,6] name[7,11] {[12,13] name[14,20] }[21,22] name[23,27] string[28,33|29,32]="foo" ;[33,34] end=35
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
