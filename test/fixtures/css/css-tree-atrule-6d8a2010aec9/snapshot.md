## tokenizes: tokens

```
at-keyword[0,7|1,7] semicolon[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: AtRule[0,7] name="atrule" name[1,7]
```

## prints {"mode":"beautify"}: code

```
@atrule;

```

## prints {"mode":"minify"}: code

```
@atrule;
```

## prints {"mode":"copy"}: code

```
@atrule;
```
