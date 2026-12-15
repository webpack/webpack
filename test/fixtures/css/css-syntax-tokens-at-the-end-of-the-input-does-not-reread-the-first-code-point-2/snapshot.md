## tokenizes: tokens

```
at-keyword[0,3|1,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
  rules: AtRule[0,3] name="-a" name[1,3]
```

## prints {"mode":"beautify"}: code

```
@-a;

```

## prints {"mode":"copy"}: code

```
@-a
```

## prints {"mode":"minify"}: code

```
@-a;
```
