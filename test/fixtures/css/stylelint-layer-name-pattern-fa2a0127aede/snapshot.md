## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,17|9,16] whitespace[17,18] function[18,24|18,23] ident[24,27] right-parenthesis[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,17] value="foo.css" value[9,16]
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Function[18,28] name="layer" name[18,23]
      value: Ident[24,27] value="foo"
```

## prints {"mode":"beautify"}: code

```
@import "foo.css" layer(foo);

```

## prints {"mode":"copy"}: code

```
@import "foo.css" layer(foo)
```

## prints {"mode":"minify"}: code

```
@import "foo.css" layer(foo);
```
