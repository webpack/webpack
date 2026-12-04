## tokenizes: tokens

```
name[0,1] :[1,2] while[3,8] ([9,10] true[10,14] )[14,15] {[16,17] name[18,19] :[19,20] while[21,26] ([27,28] true[28,32] )[32,33] {[34,35] }[36,37] }[38,39] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,19]:label-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Label 'x' is already declared (1:18)
```
