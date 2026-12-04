## tokenizes: tokens

```
name[0,6] name[7,8] {[9,10] name[13,14] ;[14,15] }[16,17] comment[18,55|20,55|18,20]// error[56,58]:invalid-or-missing-exponent end=56
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
