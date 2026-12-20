## tokenizes: tokens

```
const[0,5] {[6,7] }[7,8] !/~[8,9] =[10,11] {[12,13] }[13,14] ;[14,15] end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,9]:declaration-missing-initializer
```

## prints {"mode":"beautify"}: code

```
throws: Complex binding patterns require an initialization value (1:8)
```
