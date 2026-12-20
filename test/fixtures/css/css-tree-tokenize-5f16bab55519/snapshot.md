## tokenizes: tokens

```
at-keyword[0,9|1,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: AtRule[0,9] name="--123foo" name[1,9]
```

## prints {"mode":"beautify"}: code

```
@--123foo;

```

## prints {"mode":"copy"}: code

```
@--123foo
```

## prints {"mode":"minify"}: code

```
@--123foo;
```
