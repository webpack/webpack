## tokenizes: tokens

```
import[0,6] name[7,11] {[12,13] name[14,18] name[19,22] }[23,24] name[25,29] string[30,35|31,34]="foo" ;[35,36] end=37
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
