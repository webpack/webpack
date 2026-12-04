## tokenizes: tokens

```
if[0,2] ([3,4] typeof[4,10] name[11,17] ==/!=/===/!==[18,21] string[22,33|23,32]="undefined" )[33,34] {[35,36] return[37,43] ;[43,44] }[45,46] name[47,53] .[53,54] name[54,61] =[62,63] num[64,65] ;[65,66] end=66
```

## parses: tree

```
undefined
```

## parses: errors

```
error[37,43]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (1:37)
```
