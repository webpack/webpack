## tokenizes: tokens

```
at-keyword[0,15|1,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[0,15] name="--foo123bar" name[1,15]
```

## prints {"mode":"beautify"}: code

```
@--foo\31 23bar;

```

## prints {"mode":"minify"}: code

```
@--foo123bar;
```

## prints {"mode":"copy"}: code

```
@--foo\31 23bar
```
