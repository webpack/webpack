## tokenizes: tokens

```
name[0,7] name[8,14] string[15,18|16,17]="m" {[19,20] name[23,26] name[27,28] :[28,29] name[30,36] ;[36,37] name[40,46] {[47,48] name[53,56] name[57,58] :[58,59] name[60,66] ;[66,67] }[70,71] }[72,73] end=74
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
