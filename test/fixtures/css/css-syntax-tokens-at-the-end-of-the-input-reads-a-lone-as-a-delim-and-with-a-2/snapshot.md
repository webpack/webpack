## tokenizes: tokens

```
at-keyword[0,2|1,2] end=2
```

## parses: tree

```
Stylesheet[0,2]
  rules: AtRule[0,2] name="a" name[1,2]
```

## prints {"mode":"beautify"}: code

```
@a;

```

## prints {"mode":"copy"}: code

```
@a
```

## prints {"mode":"minify"}: code

```
@a;
```
