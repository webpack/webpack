## tokenizes: tokens

```
at-keyword[0,8|1,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: AtRule[0,8] name="foo-bar" name[1,8]
```

## prints {"mode":"beautify"}: code

```
@foo-bar;

```

## prints {"mode":"copy"}: code

```
@foo-bar
```

## prints {"mode":"minify"}: code

```
@foo-bar;
```
