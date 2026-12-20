## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,14|9,13] semicolon[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[0,14] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,14] value="test" value[9,13]
```

## prints {"mode":"beautify"}: code

```
@import "test";

```

## prints {"mode":"minify"}: code

```
@import "test";
```

## prints {"mode":"copy"}: code

```
@import "test";
```
