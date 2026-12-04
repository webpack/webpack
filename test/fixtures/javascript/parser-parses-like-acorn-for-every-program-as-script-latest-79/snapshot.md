## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?.[5,7] name[7,8] `[8,9] template[9,10] `[10,11] ;[11,12] end=12
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,9]:optional-chaining-no-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in the tag of tagged template expressions (1:8)
```
