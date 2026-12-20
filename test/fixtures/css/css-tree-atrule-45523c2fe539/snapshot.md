## tokenizes: tokens

```
at-keyword[0,6|1,6] semicolon[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: AtRule[0,6] name="media" name[1,6]
```

## prints {"mode":"beautify"}: code

```
@media;

```

## prints {"mode":"minify"}: code

```
@media;
```

## prints {"mode":"copy"}: code

```
@media;
```
