## tokenizes: tokens

```
at-keyword[0,7|1,7] delim[7,8] semicolon[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: AtRule[0,8] name="atrule" name[1,7]
    prelude: Delim[7,8] value="!"
```

## prints {"mode":"beautify"}: code

```
@atrule !;

```

## prints {"mode":"minify"}: code

```
@atrule!;
```

## prints {"mode":"copy"}: code

```
@atrule!;
```
