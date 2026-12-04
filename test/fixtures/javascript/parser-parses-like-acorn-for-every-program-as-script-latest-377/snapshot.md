## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,15] =[16,17] error[20,21]:strict-numeric-escape end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,21]:strict-numeric-escape
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid escape sequence (1:20)
```
