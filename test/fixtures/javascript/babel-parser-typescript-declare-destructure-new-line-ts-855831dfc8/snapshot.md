## tokenizes: tokens

```
name[0,7] const[8,13] {[14,15] name[16,17] ,[17,18] name[19,20] }[21,22] :[22,23] {[24,25] name[26,27] :[27,28] name[29,35] ,[35,36] name[37,38] :[38,39] name[40,46] }[47,48] ;[48,49] end=50
```

## parses: tree

```
undefined
```

## parses: errors

```
error[22,23]:declaration-missing-initializer
```

## prints {"mode":"beautify"}: code

```
throws: Complex binding patterns require an initialization value (2:14)
```
