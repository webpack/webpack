## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,17|9,16] whitespace[17,18] function[18,24|18,23] ident[24,27] comma[27,28] whitespace[28,29] ident[29,32] right-parenthesis[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,17] value="foo.css" value[9,16]
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Function[18,33] name="layer" name[18,23]
      value[0]: Ident[24,27] value="foo"
      value[1]: Comma[27,28] value=","
      value[2]: Whitespace[28,29] value=" "
      value[3]: Ident[29,32] value="Bar"
```

## prints {"mode":"beautify"}: code

```
@import "foo.css" layer(foo, Bar);

```

## prints {"mode":"minify"}: code

```
@import "foo.css" layer(foo,Bar);
```

## prints {"mode":"copy"}: code

```
@import "foo.css" layer(foo, Bar)
```
