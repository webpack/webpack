## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] export[15,21] const[22,27] name[28,29] =[30,31] num[32,33] ;[33,34] }[35,36] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,21]:unexpected-import-export
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'import' and 'export' may only appear at the top level (1:15)
```
