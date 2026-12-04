## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,16|13,16]="foo" =[17,18] string[19,24|20,23]="bar" ;[24,25] name[28,34] privateId[35,39|36,39]="bar" =[40,41] name[42,45] ;[45,46] name[49,56] privateId[57,61|58,61]="qux" :[61,62] name[63,68] </>/<=/>=[68,69] name[69,75] </>/<=/>=[75,76] ;[76,77] }[78,79] end=80
```

## parses: tree

```
undefined
```

## parses: errors

```
error[57,61]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (4:10)
```
