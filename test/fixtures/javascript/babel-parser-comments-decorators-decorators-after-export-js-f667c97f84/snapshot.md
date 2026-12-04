## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* export[8,14] comment[15,22|17,20|15,17]/* error[23,23]:invalid-or-unexpected-token end=23
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,23]:invalid-or-unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected character '@' (1:23)
```
