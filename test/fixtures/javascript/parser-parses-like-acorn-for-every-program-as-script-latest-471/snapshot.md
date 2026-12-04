## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,20] name[21,22] ;[22,23] }[24,25] end=25
```

## parses: tree

```
undefined
```

## parses: errors

```
error[22,23]:declaration-missing-initializer
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Missing initializer in using declaration (1:22)
```
