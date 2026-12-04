## tokenizes: tokens

```
string[0,3|1,2]="a" ;[4,5] string[5,17|6,16]="use strict" error[18,21]:invalid-or-missing-exponent end=18
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,21]:invalid-or-missing-exponent
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid number (3:0)
```
