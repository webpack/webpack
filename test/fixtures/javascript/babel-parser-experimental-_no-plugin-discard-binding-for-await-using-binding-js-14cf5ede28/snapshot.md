## tokenizes: tokens

```
name[0,5] ([6,7] )[7,8] =>[9,11] {[12,13] for[16,19] ([19,20] name[20,25] name[26,31] void[32,36] name[37,39] [[40,41] ][41,42] )[42,43] ;[43,44] }[45,46] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
error[32,36]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'void' (2:18)
```
