## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,19] name[20,23] :[23,24] name[25,31] =[32,33] string[34,40|35,39]="test" ;[40,41] }[42,43] end=44
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,23]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:10)
```
