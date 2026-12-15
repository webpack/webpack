## tokenizes: tokens

```
at-keyword[0,7|1,7] semicolon[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: AtRule[0,7] name="import" name[1,7]
```

## prints {"mode":"beautify"}: code

```
@import;

```

## prints {"mode":"minify"}: code

```
@import;
```

## prints {"mode":"copy"}: code

```
@import;
```
