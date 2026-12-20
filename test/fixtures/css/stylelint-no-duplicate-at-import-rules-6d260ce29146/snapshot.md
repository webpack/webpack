## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,15|9,14] semicolon[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,15] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,15] value="a.css" value[9,14]
```

## prints {"mode":"beautify"}: code

```
@import "a.css";

```

## prints {"mode":"minify"}: code

```
@import "a.css";
```

## prints {"mode":"copy"}: code

```
@import "a.css";
```
