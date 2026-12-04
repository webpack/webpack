## tokenizes: tokens

```
name[0,1] =[2,3] error[4,10]:escaped-char-not-an-identifier end=4
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,10]:escaped-char-not-an-identifier
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid Unicode escape (1:4)
```
