## tokenizes: tokens

```
name[0,1] ?.[1,3] `[3,4] template[4,5] `[5,6] ;[6,7] end=7
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,4]:optional-chaining-no-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in the tag of tagged template expressions (1:3)
```
