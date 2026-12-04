## tokenizes: tokens

```
name[0,3] :[3,4] name[5,10] name[11,12] =[13,14] name[15,16] ;[16,17] end=17
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,10]:unexpected-lexical-declaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Using declaration is not allowed in single-statement positions (1:5)
```
