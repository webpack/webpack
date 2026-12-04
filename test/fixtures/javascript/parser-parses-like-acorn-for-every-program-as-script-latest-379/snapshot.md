## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,15] =[16,17] error[19,22]:strict-numeric-escape end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,22]:strict-numeric-escape
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Octal literal in strict mode (1:19)
```
