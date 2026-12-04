## tokenizes: tokens

```
([0,1] {[1,2] name[3,6] name[7,11] ([11,12] )[12,13] {[14,15] }[16,17] }[18,19] )[19,20] =>[21,23] num[24,26] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,11]:pattern-has-accessor
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Object pattern can't contain getter or setter (1:7)
```
