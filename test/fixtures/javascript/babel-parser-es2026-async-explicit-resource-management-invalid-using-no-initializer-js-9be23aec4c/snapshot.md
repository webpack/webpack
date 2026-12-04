## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] name[23,28] name[29,34] name[35,36] ;[36,37] }[38,39] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
error[36,37]:declaration-missing-initializer
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Missing initializer in await using declaration (2:15)
```
