## tokenizes: tokens

```
([0,1] {[1,2] name[3,6] name[7,8] ([8,9] )[9,10] {[11,12] }[12,13] }[14,15] =[16,17] name[18,19] )[19,20] ;[20,21] end=21
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:pattern-has-accessor
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Object pattern can't contain getter or setter (1:7)
```
