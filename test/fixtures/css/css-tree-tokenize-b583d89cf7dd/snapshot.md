## tokenizes: tokens

```
at-keyword[0,6|1,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: AtRule[0,6] name="--foo" name[1,6]
```

## prints {"mode":"beautify"}: code

```
@--foo;

```

## prints {"mode":"copy"}: code

```
@--foo
```

## prints {"mode":"minify"}: code

```
@--foo;
```
