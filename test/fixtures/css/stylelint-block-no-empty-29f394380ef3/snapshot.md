## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,17|9,16] semicolon[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,17] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,17] value="foo.css" value[9,16]
```

## prints {"mode":"beautify"}: code

```
@import "foo.css";

```

## prints {"mode":"minify"}: code

```
@import "foo.css";
```

## prints {"mode":"copy"}: code

```
@import "foo.css";
```
