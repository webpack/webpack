## tokenizes: tokens

```
export[0,6] name[7,12] {[13,14] name[15,16] }[17,18] name[19,23] string[24,27|25,26]="x" ;[27,28] export[29,35] name[36,41] *[42,43] name[44,46] name[47,49] name[50,54] string[55,58|56,57]="x" ;[58,59] end=60
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
