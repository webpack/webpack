## tokenizes: tokens

```
([0,1] [[1,2] name[2,3] _=[4,6] name[7,8] ][8,9] =[10,11] name[12,13] )[13,14] end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,3]:missing-eq-in-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Only '=' operator can be used for specifying default value. (1:3)
```
