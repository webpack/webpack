## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] url[8,17|12,16] whitespace[17,18] function[18,24|18,23] ident[24,27] right-parenthesis[27,28] semicolon[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,28] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Url[8,17] value="test" value[12,16]
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Function[18,28] name="layer" name[18,23]
      value: Ident[24,27] value="foo"
```

## prints {"mode":"beautify"}: code

```
@import url(test) layer(foo);

```

## prints {"mode":"minify"}: code

```
@import url(test) layer(foo);
```

## prints {"mode":"copy"}: code

```
@import url(test) layer(foo);
```
