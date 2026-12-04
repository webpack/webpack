## tokenizes: tokens

```
name[0,3] {[4,5] }[5,6] !/~[6,7] =[8,9] {[10,11] }[11,12] ;[12,13] end=13
```

## parses: tree

```
undefined
```

## parses: errors

```
error[6,7]:declaration-missing-initializer
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Complex binding patterns require an initialization value (1:6)
```
