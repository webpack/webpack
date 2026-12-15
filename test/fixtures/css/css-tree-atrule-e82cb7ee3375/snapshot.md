## tokenizes: tokens

```
at-keyword[0,10|1,10] semicolon[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: AtRule[0,10] name="font-face" name[1,10]
```

## prints {"mode":"beautify"}: code

```
@font-face;

```

## prints {"mode":"minify"}: code

```
@font-face;
```

## prints {"mode":"copy"}: code

```
@font-face;
```
