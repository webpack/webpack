## tokenizes: tokens

```
at-keyword[0,10|1,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: AtRule[0,10] name="--foo-bar" name[1,10]
```

## prints {"mode":"beautify"}: code

```
@--foo-bar;

```

## prints {"mode":"copy"}: code

```
@--foo-bar
```

## prints {"mode":"minify"}: code

```
@--foo-bar;
```
