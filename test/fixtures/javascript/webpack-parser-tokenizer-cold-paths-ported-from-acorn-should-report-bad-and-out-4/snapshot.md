## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,19] =[20,21] error[24,25]:strict-numeric-escape end=24
```

## parses: tree

```
undefined
```

## parses: errors

```
error[24,25]:strict-numeric-escape
```

## prints {"mode":"beautify"}: code

```
throws: Invalid escape sequence (1:24)
```
