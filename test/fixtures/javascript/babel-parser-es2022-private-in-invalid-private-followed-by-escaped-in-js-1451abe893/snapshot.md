## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[12,14|13,14]="x" ;[14,15] name[18,19] ([19,20] name[20,21] )[21,22] {[23,24] return[29,35] privateId[36,38|37,38]="x" name[39,46]="in" name[47,48] ;[48,49] }[52,53] }[54,55] end=56
```

## parses: tree

```
undefined
```

## parses: errors

```
error[39,46]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (4:14)
```
