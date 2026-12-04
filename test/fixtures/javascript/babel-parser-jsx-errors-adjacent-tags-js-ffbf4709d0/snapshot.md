## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] </>/<=/>=[8,9] name[9,12] </>/<=/>=[12,13] name[13,16] </>/<=/>=[16,17] regexp[17,35|18,31|32,35]=/div><div>two</div </>/<=/>=[35,36] ;[36,37] end=38
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,9]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
