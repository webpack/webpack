## tokenizes: tokens

```
name[0,3] name[4,15] =[16,17] name[18,24] {[25,26] export[28,34] name[35,38] name[39,40] =[41,42] num[43,44] ;[44,45] }[46,47] ;[47,48] name[50,53] ([53,54] name[54,60] {[61,62] export[63,69] name[70,73] name[74,77] =[78,79] string[80,85|81,84]="foo" ;[85,86] }[87,88] )[88,89] end=90
```

## parses: tree

```
undefined
```

## parses: errors

```
error[25,26]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:25)
```
