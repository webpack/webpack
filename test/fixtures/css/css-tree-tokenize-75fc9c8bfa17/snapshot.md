## tokenizes: tokens

```
at-keyword[0,13|1,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,13] name="foo123bar" name[1,13]
```

## prints {"mode":"beautify"}: code

```
@foo\31 23bar;

```

## prints {"mode":"minify"}: code

```
@foo123bar;
```

## prints {"mode":"copy"}: code

```
@foo\31 23bar
```
