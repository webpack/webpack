## tokenizes: tokens

```
at-keyword[0,6|1,6] semicolon[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: AtRule[0,6] name="layer" name[1,6]
```

## prints {"mode":"beautify"}: code

```
@layer;

```

## prints {"mode":"minify"}: code

```
@layer;
```

## prints {"mode":"copy"}: code

```
@layer;
```
