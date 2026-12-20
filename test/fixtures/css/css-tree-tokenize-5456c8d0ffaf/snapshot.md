## tokenizes: tokens

```
at-keyword[0,4|1,4] end=4
```

## parses: tree

```
Stylesheet[0,4]
  rules: AtRule[0,4] name="---" name[1,4]
```

## prints {"mode":"beautify"}: code

```
@---;

```

## prints {"mode":"copy"}: code

```
@---
```

## prints {"mode":"minify"}: code

```
@---;
```
