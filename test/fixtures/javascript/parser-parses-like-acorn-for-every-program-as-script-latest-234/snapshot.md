## tokenizes: tokens

```
const[0,5] [[6,7] name[7,8] ][8,9] =[10,11] name[12,13] ,[13,14] name[15,16] ;[16,17] end=17
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,17]:declaration-missing-initializer
```

## prints {"mode":"beautify"}: code

```
throws: Missing initializer in const declaration (1:16)
```
