## tokenizes: tokens

```
export[0,6] name[7,11] {[12,13] name[14,18] string[19,22|20,21]="a" }[23,24] name[25,29] string[30,33|31,32]="m" ;[33,34] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
