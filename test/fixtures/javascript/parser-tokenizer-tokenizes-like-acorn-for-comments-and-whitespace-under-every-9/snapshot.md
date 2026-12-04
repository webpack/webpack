## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* error[9,11]:unterminated-reg-exp end=9
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,11]:unterminated-reg-exp
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated regular expression (1:9)
```
