## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,20] name[21,29] [[30,31] string[31,36|32,35]="bar" ][36,37] ;[37,38] }[39,40] end=41
```

## parses: tree

```
undefined
```

## parses: errors

```
error[30,31]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:18)
```
