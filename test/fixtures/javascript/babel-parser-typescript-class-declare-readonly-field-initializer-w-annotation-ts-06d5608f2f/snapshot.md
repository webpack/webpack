## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,19] name[20,28] name[29,32] :[32,33] name[34,40] =[41,42] string[43,49|44,48]="test" ;[49,50] name[53,60] name[61,64] :[64,65] name[66,72] =[73,74] string[75,81|76,80]="test" ;[81,82] }[83,84] end=85
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,28]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:10)
```
