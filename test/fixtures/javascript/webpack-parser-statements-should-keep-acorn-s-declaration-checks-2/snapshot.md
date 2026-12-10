## tokenizes: tokens

```
name[0,3] {[4,5] name[5,6] }[6,7] ;[7,8] end=8
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:declaration-missing-initializer
```

## prints {"mode":"beautify"}: code

```
throws: Complex binding patterns require an initialization value (1:7)
```
