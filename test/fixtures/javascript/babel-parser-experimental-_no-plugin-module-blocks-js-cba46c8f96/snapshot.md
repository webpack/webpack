## tokenizes: tokens

```
name[0,3] name[4,15] =[16,17] name[18,24] {[25,26] export[29,35] name[36,39] name[40,41] =[42,43] num[44,45] ;[45,46] }[47,48] ;[48,49] name[50,53] name[54,67] =[68,69] name[70,75] import[76,82] ([82,83] name[83,94] )[94,95] ;[95,96] end=97
```

## parses: tree

```
undefined
```

## parses: errors

```
error[25,26]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:25)
```
