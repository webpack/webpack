## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] ([8,9] {[9,10] name[11,12] }[13,14] :[15,16] name[17,20] =[21,22] string[23,28|24,27]="foo" )[28,29] =>[30,32] {[33,34] }[34,35] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:15)
```
