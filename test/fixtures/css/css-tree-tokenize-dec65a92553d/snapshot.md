## tokenizes: tokens

```
at-keyword[0,14|1,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: AtRule[0,14] name="-foo123bar" name[1,14]
```

## prints {"mode":"beautify"}: code

```
@-foo\31 23bar;

```

## prints {"mode":"minify"}: code

```
@-foo123bar;
```

## prints {"mode":"copy"}: code

```
@-foo\31 23bar
```
