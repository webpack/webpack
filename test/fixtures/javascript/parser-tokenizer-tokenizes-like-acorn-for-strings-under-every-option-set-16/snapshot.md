## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] error[15,18]:strict-numeric-escape end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,18]:strict-numeric-escape
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Octal literal in strict mode (1:15)
```
