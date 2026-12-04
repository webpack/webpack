## tokenizes: tokens

```
import[0,6] name[7,11] {[12,13] string[14,17|15,16]="a" name[18,20] name[21,22] }[23,24] name[25,29] string[30,33|31,32]="x" ;[33,34] import[35,41] typeof[42,48] {[49,50] string[51,54|52,53]="c" name[55,57] name[58,59] }[60,61] name[62,66] string[67,70|68,69]="x" ;[70,71] end=72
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
