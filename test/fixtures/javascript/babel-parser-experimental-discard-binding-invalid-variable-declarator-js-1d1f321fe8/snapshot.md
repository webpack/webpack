## tokenizes: tokens

```
{[0,1] var[4,7] void[8,12] =[13,14] name[15,16] ([16,17] )[17,18] ;[18,19] }[20,21] {[22,23] name[26,29] void[30,34] =[35,36] name[37,38] ([38,39] )[39,40] ,[40,41] void[42,46] =[47,48] name[49,50] ([50,51] )[51,52] ;[52,53] }[54,55] {[56,57] const[60,65] void[66,70] =[71,72] name[73,74] ([74,75] )[75,76] ,[76,77] name[78,79] =[80,81] name[82,83] ([83,84] )[84,85] ;[85,86] }[87,88] end=89
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,12]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'void' (2:6)
```
