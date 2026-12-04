## tokenizes: tokens

```
var[0,3] {[4,5] name[5,6] }[6,7] :[7,8] {[9,10] name[10,11] :[11,12] name[13,19] ;[19,20] }[21,22] =[23,24] {[25,26] name[27,28] :[28,29] string[30,37|31,36]="hello" }[38,39] ;[39,40] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:declaration-missing-initializer
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Complex binding patterns require an initialization value (1:7)
```
