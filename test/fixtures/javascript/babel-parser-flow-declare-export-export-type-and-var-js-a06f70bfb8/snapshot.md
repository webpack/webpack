## tokenizes: tokens

```
name[0,7] name[8,14] string[15,20|16,19]="foo" {[21,22] name[23,30] export[31,37] name[38,42] name[43,46] =[47,48] name[49,55] ;[55,56] name[57,64] export[65,71] var[72,75] name[76,79] :[79,80] name[81,87] ;[87,88] }[89,90] end=91
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
