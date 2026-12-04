## tokenizes: tokens

```
name[0,1] =[2,3] error[5,5]:missing-unicode-escape end=5
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:missing-unicode-escape
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Expecting Unicode escape sequence \uXXXX (1:5)
```
