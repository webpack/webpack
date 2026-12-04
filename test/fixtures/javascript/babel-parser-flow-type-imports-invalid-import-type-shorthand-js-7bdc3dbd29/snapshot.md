## tokenizes: tokens

```
import[0,6] typeof[7,13] {[14,15] typeof[15,21] name[22,23] }[23,24] name[25,29] string[30,35|31,34]="foo" ;[35,36] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
