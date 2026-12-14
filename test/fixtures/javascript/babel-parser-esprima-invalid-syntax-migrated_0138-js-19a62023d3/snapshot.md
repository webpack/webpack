## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,12] ,[12,13] name[14,15] ;[15,16] end=17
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
throws: Missing initializer in const declaration (1:15)
```
