## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] string[12,25|13,24]="constructor" ([25,26] this[26,30] :[30,31] name[32,38] )[38,39] {[40,41] }[41,42] }[43,44] end=45
```

## parses: tree

```
undefined
```

## parses: errors

```
error[26,30]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'this' (2:16)
```
