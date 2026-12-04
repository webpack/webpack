## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] import[16,22] name[23,25] =[26,27] name[28,29] ;[29,30] export[33,39] name[40,49] name[50,51] {[52,53] import[58,64] name[65,67] =[68,69] name[70,71] .[71,72] name[72,73] ;[73,74] }[77,78] }[79,80] end=81
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
