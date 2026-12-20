## tokenizes: tokens

```
at-keyword[0,6|1,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: AtRule[0,6] name="--123" name[1,6]
```

## prints {"mode":"beautify"}: code

```
@--123;

```

## prints {"mode":"copy"}: code

```
@--123
```

## prints {"mode":"minify"}: code

```
@--123;
```
