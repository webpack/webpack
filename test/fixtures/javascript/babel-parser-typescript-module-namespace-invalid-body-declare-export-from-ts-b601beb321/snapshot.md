## tokenizes: tokens

```
name[0,7] name[8,17] name[18,19] {[20,21] export[24,30] {[31,32] name[33,34] }[35,36] name[37,41] string[42,47|43,46]="foo" ;[47,48] export[51,57] *[58,59] name[60,62] name[63,65] name[66,70] string[71,76|72,75]="foo" ;[76,77] }[78,79] end=80
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
