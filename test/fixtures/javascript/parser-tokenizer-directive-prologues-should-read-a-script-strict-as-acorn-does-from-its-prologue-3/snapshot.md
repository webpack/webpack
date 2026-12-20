## tokenizes: tokens

```
string[0,3|1,2]="a" ;[4,5] string[5,17|6,16]="use strict" error[18,21]:strict-octal-literal end=18
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,21]:strict-octal-literal
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (3:0)
```
