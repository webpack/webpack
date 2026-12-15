## tokenizes: tokens

```
at-keyword[0,7|1,7] string[7,17|8,16] whitespace[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,18] name="import" name[1,7]
    prelude[0]: String[7,17] value="test.css" value[8,16]
    prelude[1]: Whitespace[17,18] value="\n"
```

## prints {"mode":"beautify"}: code

```
@import "test.css";

```

## prints {"mode":"copy"}: code

```
@import"test.css"

```

## prints {"mode":"minify"}: code

```
@import"test.css";
```
