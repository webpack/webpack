## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] name[13,14] =[15,16] name[17,22] )[22,23] {[24,25] }[25,26] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,22]:yield-in-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Yield expression cannot be a default value (1:17)
```
