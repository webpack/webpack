## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?.[5,7] name[7,8] `[9,10] template[10,11] `[11,12] end=12
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,10]:optional-chaining-no-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in the tag of tagged template expressions (2:0)
```
