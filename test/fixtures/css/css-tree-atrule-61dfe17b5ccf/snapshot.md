## tokenizes: tokens

```
at-keyword[0,5|1,5] semicolon[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: AtRule[0,5] name="test" name[1,5]
```

## prints {"mode":"beautify"}: code

```
@test;

```

## prints {"mode":"minify"}: code

```
@test;
```

## prints {"mode":"copy"}: code

```
@test;
```
