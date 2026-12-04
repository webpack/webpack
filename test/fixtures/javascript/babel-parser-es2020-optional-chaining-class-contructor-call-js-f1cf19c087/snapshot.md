## tokenizes: tokens

```
new[0,3] name[4,5] ?.[5,7] name[7,8] .[8,9] name[9,10] ([10,11] )[11,12] end=12
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,7]:optional-chaining-no-new
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Optional chaining cannot appear in the callee of new expressions (1:5)
```
