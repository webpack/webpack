## tokenizes: tokens

```
name[0,9] name[10,20] {[21,22] [[23,24] name[24,29] :[29,30] name[31,37] ][37,38] :[38,39] name[40,46] ;[46,47] name[48,54] :[54,55] name[56,62] ;[62,63] }[64,65] end=65
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,20]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
