## tokenizes: tokens

```
at-keyword[0,9|1,9] semicolon[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: AtRule[0,9] name="supports" name[1,9]
```

## prints {"mode":"beautify"}: code

```
@supports;

```

## prints {"mode":"minify"}: code

```
@supports;
```

## prints {"mode":"copy"}: code

```
@supports;
```
