## tokenizes: tokens

```
name[0,5] :[5,6] name[7,12] name[13,18] name[19,20] =[21,22] name[23,26] ([26,27] )[27,28] ;[28,29] end=30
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
