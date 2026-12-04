## tokenizes: tokens

```
name[0,8] ?.[8,10] ([10,11] name[11,12] ,[12,13] name[14,15] :[15,16] name[17,23] )[23,24] ;[24,25] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:15)
```
