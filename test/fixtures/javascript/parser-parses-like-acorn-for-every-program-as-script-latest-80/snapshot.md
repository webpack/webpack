## tokenizes: tokens

```
name[0,1] =[2,3] new[4,7] name[8,9] ?.[9,11] name[11,12] ([12,13] )[13,14] ;[14,15] end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,11]:optional-chaining-no-new
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in the callee of new expressions (1:9)
```
