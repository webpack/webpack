## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,23] </>/<=/>=[23,24] name[24,25] </>/<=/>=[25,26] ([26,27] name[27,30] :[30,31] name[32,33] )[33,34] {[35,36] }[36,37] }[38,39] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,23]:constructor-class-field
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Classes can't have a field named 'constructor' (2:2)
```
