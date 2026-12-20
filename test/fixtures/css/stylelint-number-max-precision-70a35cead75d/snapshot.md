## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,19|9,18] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,19] name="IMPORT" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,19] value="1.123.css" value[9,18]
```

## prints {"mode":"beautify"}: code

```
@import "1.123.css";

```

## prints {"mode":"minify"}: code

```
@import "1.123.css";
```

## prints {"mode":"copy"}: code

```
@IMPORT '1.123.css'
```
