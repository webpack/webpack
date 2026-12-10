## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] ([14,15] name[15,16] )[16,17] =>[18,20] error[21,23]:strict-octal-literal end=21
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,23]:strict-octal-literal
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:21)
```
