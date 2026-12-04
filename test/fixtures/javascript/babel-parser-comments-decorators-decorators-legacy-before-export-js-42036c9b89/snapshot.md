## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* error[8,8]:invalid-or-unexpected-token end=8
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,8]:invalid-or-unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected character '@' (1:8)
```
