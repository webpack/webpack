## tokenizes: tokens

```
import[0,6] {[7,8] name[9,13] string[14,17|15,16]="a" name[18,20] name[21,22] }[23,24] name[25,29] string[30,33|31,32]="m" ;[33,34] import[35,41] {[42,43] name[44,48] string[49,54|50,53]="c d" name[55,57] name[58,59] }[60,61] name[62,66] string[67,70|68,69]="m" ;[70,71] import[72,78] {[79,80] name[81,85] string[86,89|87,88]="f" name[90,92] name[93,95] }[96,97] name[98,102] string[103,106|104,105]="m" ;[106,107] end=108
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:14)
```
