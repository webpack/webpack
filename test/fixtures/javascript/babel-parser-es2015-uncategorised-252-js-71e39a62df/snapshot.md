## tokenizes: tokens

```
([0,1] num[1,3] ,[3,4] num[5,7] )[7,8] =>[9,11] error[12,14]:strict-octal-literal end=12
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,14]:strict-octal-literal
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:12)
```
