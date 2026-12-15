## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,17|9,16] whitespace[17,18] ident[18,23] semicolon[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,23] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,17] value="foo.css" value[9,16]
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,23] value="print"
```

## prints {"mode":"beautify"}: code

```
@import "foo.css" print;

```

## prints {"mode":"minify"}: code

```
@import "foo.css" print;
```

## prints {"mode":"copy"}: code

```
@import 'foo.css' print;
```
