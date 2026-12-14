## tokenizes: tokens

```
name[0,7] const[8,13] name[14,15] :[15,16] name[17,23] =[24,25] num[26,28] ,[28,29] name[30,31] :[31,32] name[33,39] =[40,41] string[42,53|43,52]="something" ;[53,54] end=55
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,16]:declaration-missing-initializer
```

## prints {"mode":"beautify"}: code

```
throws: Missing initializer in const declaration (2:7)
```
