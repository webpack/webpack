## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,22] [[23,24] string[24,29|25,28]="bar" ][29,30] ;[30,31] }[32,33] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,24]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:11)
```
