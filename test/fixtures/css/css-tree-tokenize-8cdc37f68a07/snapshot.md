## tokenizes: tokens

```
at-keyword[0,5|1,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: AtRule[0,5] name="-foo" name[1,5]
```

## prints {"mode":"beautify"}: code

```
@-foo;

```

## prints {"mode":"copy"}: code

```
@-foo
```

## prints {"mode":"minify"}: code

```
@-foo;
```
