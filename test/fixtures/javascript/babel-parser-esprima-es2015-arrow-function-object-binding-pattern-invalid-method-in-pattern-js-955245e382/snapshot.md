## tokenizes: tokens

```
([0,1] {[1,2] name[2,5] name[6,7] ([7,8] )[8,9] {[9,10] }[10,11] }[11,12] )[12,13] =>[14,16] num[17,18] ;[18,19] end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
error[6,7]:pattern-has-accessor
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Object pattern can't contain getter or setter (1:6)
```
