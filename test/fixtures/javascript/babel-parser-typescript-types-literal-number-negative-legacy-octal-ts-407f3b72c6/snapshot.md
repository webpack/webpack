## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] +/-[7,8] error[8,10]:invalid-or-missing-exponent end=8
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
