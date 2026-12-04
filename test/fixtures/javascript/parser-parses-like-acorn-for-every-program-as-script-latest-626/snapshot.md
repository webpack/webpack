## tokenizes: tokens

```
name[0,1] =[2,3] error[5,6]:unexpected-numeric-separator end=5
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[5,6]:unexpected-numeric-separator error[6,7]:number-identifier
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the last of digits (1:5)
```
