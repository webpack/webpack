## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,17|9,16] whitespace[17,18] ident[18,24] semicolon[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,24] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,17] value="foo.css" value[9,16]
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,24] value="screen"
```

## prints {"mode":"beautify"}: code

```
@import "foo.css" screen;

```

## prints {"mode":"minify"}: code

```
@import "foo.css" screen;
```

## prints {"mode":"copy"}: code

```
@import 'foo.css' screen;
```
