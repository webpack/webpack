## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,16] {[17,18] export[21,27] const[28,33] name[34,37] =[38,39] string[40,45|41,44]="foo" ;[45,46] export[49,55] {[56,57] name[58,61] }[62,63] ;[63,64] }[65,66] ;[66,67] end=68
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
