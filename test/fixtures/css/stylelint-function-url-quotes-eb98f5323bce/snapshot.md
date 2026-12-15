## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,22|12,21] semicolon[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,22] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,22] value="@variable" value[12,21]
```

## prints {"mode":"beautify"}: code

```
@import url(@variable);

```

## prints {"mode":"minify"}: code

```
@import url(@variable);
```

## prints {"mode":"copy"}: code

```
@import url(@variable);
```
