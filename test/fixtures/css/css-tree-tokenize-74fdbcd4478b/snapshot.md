## tokenizes: tokens

```
at-keyword[0,3|1,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
  rules: AtRule[0,3] name="--" name[1,3]
```

## prints {"mode":"beautify"}: code

```
@--;

```

## prints {"mode":"copy"}: code

```
@--
```

## prints {"mode":"minify"}: code

```
@--;
```
