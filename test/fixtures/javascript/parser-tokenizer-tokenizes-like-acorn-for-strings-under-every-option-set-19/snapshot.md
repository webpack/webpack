## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] error[16,17]:strict-numeric-escape end=16
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,17]:strict-numeric-escape
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid escape sequence (1:16)
```
