## tokenizes: tokens

```
string[0,3|1,2]="a" ;[3,4] string[5,17|6,16]="use strict" ;[17,18] error[19,22]:invalid-or-missing-exponent end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,22]:invalid-or-missing-exponent
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid number (1:19)
```
