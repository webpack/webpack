## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="a" ;[12,13] name[14,15] ([15,16] )[16,17] {[18,19] this[20,24] .[24,25] error[26,26]:invalid-or-unexpected-token end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[26,27]:invalid-or-unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected character ';' (1:26)
```
