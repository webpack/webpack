## tokenizes: tokens

```
name[0,1] :[1,2] {[3,4] continue[5,13] name[14,15] ;[15,16] }[17,18] end=18
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,13]:illegal-break-continue
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unsyntactic continue (1:5)
```
