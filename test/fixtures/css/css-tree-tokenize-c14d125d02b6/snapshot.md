## tokenizes: tokens

```
at-keyword[0,9|1,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: AtRule[0,9] name="-foo-bar" name[1,9]
```

## prints {"mode":"beautify"}: code

```
@-foo-bar;

```

## prints {"mode":"copy"}: code

```
@-foo-bar
```

## prints {"mode":"minify"}: code

```
@-foo-bar;
```
