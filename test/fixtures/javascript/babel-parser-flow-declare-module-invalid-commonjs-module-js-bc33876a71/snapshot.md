## tokenizes: tokens

```
name[0,7] name[8,14] string[15,20|16,19]="foo" {[21,22] name[23,30] name[31,37] .[37,38] name[38,45] :[45,46] name[47,53] ;[53,54] name[55,62] export[63,69] var[70,73] name[74,75] :[75,76] name[77,83] ;[83,84] }[86,87] end=88
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
