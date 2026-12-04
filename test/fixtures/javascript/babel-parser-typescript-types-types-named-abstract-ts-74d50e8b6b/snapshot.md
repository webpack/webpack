## tokenizes: tokens

```
name[0,4] name[5,13] =[14,15] string[16,26|17,25]="abstract" ;[26,27] name[28,31] name[32,33] :[33,34] name[35,43] ;[43,44] end=45
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
