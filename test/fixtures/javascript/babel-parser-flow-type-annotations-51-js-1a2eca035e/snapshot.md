## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] string[12,17|13,16]="bar" </>/<=/>=[17,18] name[18,19] </>/<=/>=[19,20] ([20,21] )[21,22] {[23,24] }[25,26] }[27,28] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,18]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:17)
```
