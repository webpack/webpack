## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] var[14,17] name[18,19] =[20,21] error[23,27]:strict-numeric-escape end=23
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,27]:strict-numeric-escape
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Octal literal in strict mode (1:23)
```
