## tokenizes: tokens

```
while[0,5] ([6,7] name[7,8] )[8,9] export[10,16] const[17,22] name[23,24] =[25,26] num[27,28] ;[28,29] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,16]:unexpected-import-export
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'import' and 'export' may only appear at the top level (1:10)
```
