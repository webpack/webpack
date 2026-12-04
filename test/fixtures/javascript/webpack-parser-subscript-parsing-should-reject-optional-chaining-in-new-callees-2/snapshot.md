## tokenizes: tokens

```
name[0,1] ?.[1,3] name[3,4] `[4,5] template[5,6] `[6,7] ;[7,8] end=8
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,5]:optional-chaining-no-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in the tag of tagged template expressions (1:4)
```
