## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" ;[14,15] name[18,19] =[20,21] privateId[22,24|23,24]="x" in[27,34]="in" error[27,34]:invalid-escaped-reserved-word end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[27,34]:invalid-escaped-reserved-word error[35,36]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword in (4:2)
```
