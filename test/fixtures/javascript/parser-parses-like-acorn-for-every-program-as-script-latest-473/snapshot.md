## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] name[7,12] name[13,14] =[15,16] name[17,18] ;[18,19] end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,12]:unexpected-lexical-declaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Using declaration is not allowed in single-statement positions (1:7)
```
