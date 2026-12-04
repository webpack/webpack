## tokenizes: tokens

```
import[0,6] name[7,11] {[12,13] name[14,17] }[18,19] name[20,24] string[25,30|26,29]="bar" ;[30,31] export[32,38] name[39,43] {[44,45] name[46,49] }[50,51] ;[51,52] export[53,59] name[60,64] *[65,66] name[67,71] string[72,77|73,76]="bar" ;[77,78] end=79
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
