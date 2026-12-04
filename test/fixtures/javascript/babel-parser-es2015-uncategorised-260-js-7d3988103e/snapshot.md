## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[12,13] string[14,26|15,25]="use strict" ;[26,27] name[28,29] ([29,30] name[30,35] name[36,37] )[37,38] }[39,40] )[40,41] end=41
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[30,35]:unexpected-reserved-word error[36,37]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:30)
```
