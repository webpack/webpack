## tokenizes: tokens

```
at-keyword[0,4|1,4] end=4
```

## parses: tree

```
Stylesheet[0,4]
  rules: AtRule[0,4] name="foo" name[1,4]
```

## prints {"mode":"beautify"}: code

```
@foo;

```

## prints {"mode":"copy"}: code

```
@foo
```

## prints {"mode":"minify"}: code

```
@foo;
```
