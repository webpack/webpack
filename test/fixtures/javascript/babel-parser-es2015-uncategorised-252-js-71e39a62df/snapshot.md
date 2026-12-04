## tokenizes: tokens

```
([0,1] num[1,3] ,[3,4] num[5,7] )[7,8] =>[9,11] error[12,14]:invalid-or-missing-exponent end=12
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,14]:invalid-or-missing-exponent
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid number (1:12)
```
