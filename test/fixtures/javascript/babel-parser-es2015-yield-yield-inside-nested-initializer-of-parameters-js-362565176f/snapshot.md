## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] ([16,17] name[17,18] =[19,20] name[21,22] =[23,24] name[25,30] )[30,31] =>[32,34] {[35,36] }[36,37] ;[37,38] }[39,40] function[41,49] *[49,50] name[51,52] ([52,53] )[53,54] {[55,56] ([57,58] [[58,59] name[59,60] =[61,62] name[63,64] =[65,66] name[67,72] ][72,73] )[73,74] =>[75,77] {[78,79] }[79,80] ;[80,81] }[82,83] end=84
```

## parses: tree

```
undefined
```

## parses: errors

```
error[25,30]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (1:25)
```
